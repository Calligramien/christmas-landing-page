import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/useMediaQuery';

/**
 * Falling snow drawn on a <canvas>.
 *
 * Three depths of flakes (small and slow far away, bigger and softer up close), each one
 * swaying on its own and pushed by a gentle, changing breeze; a few flakes catch the light.
 *
 * Kept light on purpose:
 * - each flake is a ready-made glowing dot copied onto the canvas (no costly drawing per frame);
 * - the number of flakes follows the size of the area, with a ceiling;
 * - it only runs while visible on screen and while the tab is open;
 * - it starts when the browser is idle, so it never delays the first display;
 * - visitors who ask for less motion get a still, light dusting instead.
 */
type Flake = { x: number; y: number; depth: number; size: number; speed: number; swayPhase: number; swaySpeed: number; alpha: number; sparkle: number };

type SnowCanvasProps = {
  /** Flakes per 10,000 square pixels. */
  density?: number;
  maxFlakes?: number;
};

const MAX_PIXEL_RATIO = 1.5;

function createFlakeSprite(): HTMLCanvasElement {
  const size = 64;
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = size;
  const context = sprite.getContext('2d');
  if (context) {
    const glow = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    glow.addColorStop(0, 'rgba(255,255,255,1)');
    glow.addColorStop(0.35, 'rgba(255,255,255,0.85)');
    glow.addColorStop(0.6, 'rgba(240,244,255,0.25)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    context.fillStyle = glow;
    context.fillRect(0, 0, size, size);
  }
  return sprite;
}

function createFlake(width: number, height: number, anywhere: boolean): Flake {
  const depth = Math.random() ** 1.6; // most flakes far away, a few close
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : -10,
    depth,
    size: 2 + depth * 7,
    speed: 0.25 + depth * 0.9,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.006 + Math.random() * 0.012,
    alpha: 0.35 + depth * 0.5,
    sparkle: Math.random() < 0.12 ? Math.random() * Math.PI * 2 : -1,
  };
}

export function SnowCanvas({ density = 0.55, maxFlakes = 110 }: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const sprite = createFlakeSprite();
    const reducedMotion = prefersReducedMotion();
    let flakes: Flake[] = [];
    let width = 0, height = 0, frame = 0, lastTime = 0, time = 0;
    let visible = false, started = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const wanted = Math.min(maxFlakes, Math.round(((width * height) / 10000) * density * (reducedMotion ? 0.4 : 1)));
      flakes = flakes.slice(0, wanted);
      while (flakes.length < wanted) flakes.push(createFlake(width, height, true));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        let alpha = flake.alpha;
        if (flake.sparkle >= 0) alpha *= 0.65 + 0.35 * Math.sin(time * 0.05 + flake.sparkle);
        context.globalAlpha = alpha;
        const drawn = flake.size * 2.2; // the sprite includes a soft halo around the dot
        context.drawImage(sprite, flake.x - drawn / 2, flake.y - drawn / 2, drawn, drawn);
      }
      context.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const k = lastTime ? Math.min((now - lastTime) / 16.7, 3) : 1;
      lastTime = now;
      time += k;
      const breeze = Math.sin(time * 0.004) * 0.35 + Math.sin(time * 0.0013) * 0.25;
      for (const flake of flakes) {
        flake.swayPhase += flake.swaySpeed * k;
        flake.y += flake.speed * k;
        flake.x += (Math.sin(flake.swayPhase) * 0.35 + breeze) * (0.4 + flake.depth) * k;
        if (flake.y > height + 12) Object.assign(flake, createFlake(width, height, false));
        if (flake.x > width + 12) flake.x = -12;
        else if (flake.x < -12) flake.x = width + 12;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const updateRunning = () => {
      const shouldRun = started && visible && !document.hidden && !reducedMotion;
      if (shouldRun && !frame) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
      } else if (!shouldRun && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateRunning();
    });
    const resizeObserver = new ResizeObserver(() => {
      if (!started) return;
      resize();
      if (reducedMotion) draw();
    });

    const begin = () => {
      started = true;
      resize();
      draw();
      updateRunning();
    };
    const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 300));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const idleHandle = idle(begin);

    observer.observe(canvas);
    resizeObserver.observe(canvas);
    document.addEventListener('visibilitychange', updateRunning);

    return () => {
      cancelIdle(idleHandle);
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', updateRunning);
    };
  }, [density, maxFlakes]);

  return <canvas className="snow-canvas" ref={canvasRef} aria-hidden="true" />;
}
