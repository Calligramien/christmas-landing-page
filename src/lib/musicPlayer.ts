/**
 * Background Christmas music, played with the Web Audio API.
 *
 * - Nothing is downloaded until the visitor presses the button (the track is about 700 KB).
 * - Gentle fade in and fade out, loops seamlessly, pauses and resumes where it stopped.
 * - Never starts on its own (browsers forbid it, and visitors dislike it).
 */
const VOLUME = 0.4;
const FADE_IN_SECONDS = 1.2;
const FADE_OUT_SECONDS = 0.5;

type AudioContextClass = typeof AudioContext;

export class MusicPlayer {
  private context: AudioContext | null = null;
  private gain: GainNode | null = null;
  private buffer: AudioBuffer | null = null;
  private source: AudioBufferSourceNode | null = null;
  private loading: Promise<void> | null = null;
  private wantsToPlay = false;

  constructor(private readonly url: string) {}

  static isSupported(): boolean {
    return typeof window !== 'undefined' && getAudioContextClass() !== null;
  }

  /** Must be called from a click: Safari and iOS only allow sound after a user gesture. */
  async play(): Promise<void> {
    this.wantsToPlay = true;
    const { context, gain } = this.ensureContext();
    await context.resume();
    if (!this.buffer) await this.load(context);
    if (!this.wantsToPlay || !this.buffer) return;
    if (!this.source) this.startSource(context, gain, this.buffer);
    this.fadeTo(VOLUME, FADE_IN_SECONDS);
  }

  pause(): void {
    this.wantsToPlay = false;
    if (!this.context) return;
    this.fadeTo(0, FADE_OUT_SECONDS);
    const context = this.context;
    // Suspending (rather than stopping) keeps the position in the song.
    window.setTimeout(() => {
      if (!this.wantsToPlay) void context.suspend();
    }, FADE_OUT_SECONDS * 1000 + 50);
  }

  private ensureContext() {
    if (!this.context || !this.gain) {
      const AudioContextConstructor = getAudioContextClass();
      if (!AudioContextConstructor) throw new Error('Web Audio is not supported.');
      this.context = new AudioContextConstructor();
      this.gain = this.context.createGain();
      this.gain.gain.value = 0;
      this.gain.connect(this.context.destination);
    }
    return { context: this.context, gain: this.gain };
  }

  private load(context: AudioContext): Promise<void> {
    this.loading ??= fetch(this.url)
      .then((response) => {
        if (!response.ok) throw new Error(`Music file not found (${response.status}).`);
        return response.arrayBuffer();
      })
      .then((data) => context.decodeAudioData(data))
      .then((decoded) => {
        this.buffer = decoded;
      })
      .catch((error: unknown) => {
        this.loading = null; // allow a new attempt on the next click
        throw error;
      });
    return this.loading;
  }

  private startSource(context: AudioContext, gain: GainNode, buffer: AudioBuffer) {
    this.source = context.createBufferSource();
    this.source.buffer = buffer;
    this.source.loop = true;
    this.source.connect(gain);
    this.source.start(0);
  }

  private fadeTo(volume: number, seconds: number) {
    if (!this.context || !this.gain) return;
    const now = this.context.currentTime;
    const level = this.gain.gain;
    level.cancelScheduledValues(now);
    level.setValueAtTime(level.value, now);
    level.linearRampToValueAtTime(volume, now + seconds);
  }
}

function getAudioContextClass(): AudioContextClass | null {
  const legacy = (window as unknown as { webkitAudioContext?: AudioContextClass }).webkitAudioContext;
  return window.AudioContext ?? legacy ?? null;
}
