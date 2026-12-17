import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "./useMediaQuery";

/**
 * Physics of the gift card in the hero.
 *
 * Mouse, trackpad or thumb: grab it, drag it, throw it. It bounces off the edges of its frame,
 * tilts with its speed, and then, like a magnet, is pulled softly back to its place
 * (a damped spring: a little overshoot, then it settles). A tap or a click makes it hop.
 *
 * Phones: the card has touch-action "pan-y" (see voucher-card.css). A thumb moving sideways
 * grabs the card and can then take it anywhere; a thumb moving up or down still scrolls
 * the page as usual, so the card never traps the visitor in the hero.
 *
 * The animation loop only runs while the card is moving, so it costs nothing at rest.
 * Everything is written directly to the element's style, outside React, so that
 * 60 updates a second never trigger a React render.
 */

// Tuning. All values are "per frame at 60 fps"; the loop adapts to faster or slower screens.
const RESTING_ANGLE = -4; // degrees, the card's natural tilt
const FRICTION = 0.94; // speed kept from one frame to the next while flying
const RETURN_DAMPING = 0.05; // extra calm once the magnet pulls: a small overshoot, no wobbling
const BOUNCE = 0.55; // speed kept after hitting an edge
const MAGNET_STRENGTH = 0.009; // how hard the card is pulled home
const MAGNET_DELAY_MS = 380; // the pull starts a moment after the throw, which feels natural
const TILT_PER_SPEED = 1.3; // degrees of tilt per pixel of horizontal speed
const MAX_TILT = 22;
const AT_REST = 0.04;

type Bounds = { minX: number; maxX: number; minY: number; maxY: number };

export function useThrowableCard(
  stageRef: RefObject<HTMLElement | null>,
  moverRef: RefObject<HTMLElement | null>,
  cardRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const stage = stageRef.current;
    const mover = moverRef.current;
    const card = cardRef.current;
    if (!stage || !mover || !card) return;

    let x = 0,
      y = 0,
      velocityX = 0,
      velocityY = 0,
      angle = RESTING_ANGLE;
    let dragging = false,
      frame = 0,
      lastFrameTime = 0;
    let grabOffsetX = 0,
      grabOffsetY = 0,
      lastMoveTime = 0,
      releasedAt = 0,
      distanceDragged = 0;
    let bounds: Bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 };

    const clamp = (value: number, min: number, max: number) =>
      Math.max(min, Math.min(max, value));

    // Measured only when a drag starts (never on page load: no forced layout at start-up).
    const measure = () => {
      const left = mover.offsetLeft;
      const freeY = (stage.clientHeight - mover.offsetHeight) / 2;
      bounds = {
        minX: -left,
        maxX: stage.clientWidth - mover.offsetWidth - left,
        minY: -freeY,
        maxY: freeY,
      };
    };

    const render = () => {
      mover.style.transform = `translate3d(${x.toFixed(1)}px, calc(-50% + ${y.toFixed(1)}px), 0) rotate(${angle.toFixed(2)}deg)`;
    };

    const step = (time: number) => {
      const elapsed = lastFrameTime ? Math.min(time - lastFrameTime, 50) : 16.7;
      const k = elapsed / 16.7; // 1 at 60 fps, 0.5 at 120 fps
      lastFrameTime = time;

      if (dragging) {
        if (time - lastMoveTime > 60) {
          velocityX *= 0.8;
          velocityY *= 0.8;
        } // mouse held still
      } else {
        // The magnet: a spring pulling the card back to (0, 0), growing in gently after the throw.
        const magnet = Math.min(
          1,
          Math.max(0, (time - releasedAt - MAGNET_DELAY_MS) / 600),
        ); // 0 then up to 1
        const keep = (FRICTION - RETURN_DAMPING * magnet) ** k;
        velocityX = (velocityX - x * MAGNET_STRENGTH * magnet * k) * keep;
        velocityY = (velocityY - y * MAGNET_STRENGTH * magnet * k) * keep;
        x += velocityX * k;
        y += velocityY * k;
        if (x < bounds.minX) {
          x = bounds.minX;
          velocityX = -velocityX * BOUNCE;
        }
        if (x > bounds.maxX) {
          x = bounds.maxX;
          velocityX = -velocityX * BOUNCE;
        }
        if (y < bounds.minY) {
          y = bounds.minY;
          velocityY = -velocityY * BOUNCE;
        }
        if (y > bounds.maxY) {
          y = bounds.maxY;
          velocityY = -velocityY * BOUNCE;
        }
      }

      const targetAngle =
        RESTING_ANGLE + clamp(velocityX * TILT_PER_SPEED, -MAX_TILT, MAX_TILT);
      angle += (targetAngle - angle) * Math.min(1, 0.14 * k);
      render();

      const stillMoving =
        dragging ||
        Math.abs(velocityX) > AT_REST ||
        Math.abs(velocityY) > AT_REST ||
        Math.abs(x) > 0.3 ||
        Math.abs(y) > 0.3 ||
        Math.abs(targetAngle - angle) > AT_REST;
      if (stillMoving) {
        frame = requestAnimationFrame(step);
      } else {
        x = 0;
        y = 0;
        angle = RESTING_ANGLE;
        render();
        frame = 0;
        lastFrameTime = 0;
      }
    };
    const startLoop = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    // Hover: a light 3D tilt and a glare following the mouse.
    const tilt = (event: PointerEvent) => {
      if (dragging) return;
      const box = card.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width;
      const py = (event.clientY - box.top) / box.height;
      card.style.setProperty("--rx", `${((0.5 - py) * 12).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((px - 0.5) * 14).toFixed(2)}deg`);
      card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    };
    const untilt = () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch") tilt(event);
      if (!dragging) return;
      const now = performance.now();
      const elapsed = Math.max(8, now - lastMoveTime);
      const nextX = clamp(
        event.clientX - grabOffsetX,
        bounds.minX,
        bounds.maxX,
      );
      const nextY = clamp(
        event.clientY - grabOffsetY,
        bounds.minY,
        bounds.maxY,
      );
      velocityX = velocityX * 0.5 + ((nextX - x) / elapsed) * 16 * 0.5;
      velocityY = velocityY * 0.5 + ((nextY - y) / elapsed) * 16 * 0.5;
      distanceDragged += Math.abs(nextX - x) + Math.abs(nextY - y);
      x = nextX;
      y = nextY;
      lastMoveTime = now;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return; // left mouse button, or a finger
      if (event.pointerType !== "touch") event.preventDefault(); // stops text selection with a mouse
      measure();
      mover.setPointerCapture(event.pointerId);
      dragging = true;
      distanceDragged = 0;
      stage.classList.add("is-dragging");
      untilt();
      grabOffsetX = event.clientX - x;
      grabOffsetY = event.clientY - y;
      velocityX = velocityY = 0;
      lastMoveTime = performance.now();
      startLoop();
    };

    const onRelease = () => {
      if (!dragging) return;
      dragging = false;
      releasedAt = performance.now();
      stage.classList.remove("is-dragging");
      if (releasedAt - lastMoveTime > 90) velocityX = velocityY = 0; // let go without throwing
      startLoop();
    };

    // The browser took the gesture over to scroll the page (a thumb moving up or down):
    // the card simply floats back home, without being thrown.
    const onCancel = () => {
      velocityX = velocityY = 0;
      lastMoveTime = 0;
      onRelease();
    };

    // A tap or a simple click: a little hop.
    const onClick = () => {
      if (distanceDragged > 4 || prefersReducedMotion()) return;
      stage.classList.remove("wiggle");
      void stage.offsetWidth; // restart the animation
      stage.classList.add("wiggle");
    };
    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.animationName === "wiggle") stage.classList.remove("wiggle");
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measure();
        x = clamp(x, bounds.minX, bounds.maxX);
        y = clamp(y, bounds.minY, bounds.maxY);
        render();
      }, 120);
    };

    const onPointerLeave = () => {
      if (!dragging) untilt();
    };

    mover.addEventListener("pointermove", onPointerMove);
    mover.addEventListener("pointerleave", onPointerLeave);
    mover.addEventListener("pointerdown", onPointerDown);
    mover.addEventListener("pointerup", onRelease);
    mover.addEventListener("pointercancel", onCancel);
    mover.addEventListener("lostpointercapture", onRelease);
    mover.addEventListener("click", onClick);
    card.addEventListener("animationend", onAnimationEnd);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      mover.removeEventListener("pointermove", onPointerMove);
      mover.removeEventListener("pointerleave", onPointerLeave);
      mover.removeEventListener("pointerdown", onPointerDown);
      mover.removeEventListener("pointerup", onRelease);
      mover.removeEventListener("pointercancel", onCancel);
      mover.removeEventListener("lostpointercapture", onRelease);
      mover.removeEventListener("click", onClick);
      card.removeEventListener("animationend", onAnimationEnd);
      window.removeEventListener("resize", onResize);
    };
  }, [stageRef, moverRef, cardRef]);
}
