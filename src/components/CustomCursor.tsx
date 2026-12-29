import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="link"], summary, select, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"]';

const TEXT_INPUT_SELECTOR = 'input[type="text"], input[type="email"], input[type="search"], textarea';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointer.matches || reducedMotion.matches) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let onText = false;

    const dotEl = dotRef.current;
    const ringEl = ringRef.current;

    const syncState = () => {
      if (!dotEl || !ringEl) return;
      const show = visible && !onText;
      dotEl.style.opacity = show ? '1' : '0';
      ringEl.style.opacity = show ? '1' : '0';
      ringEl.classList.toggle('is-hovering', hovering);
      ringEl.classList.toggle('is-pressed', pressed);
      dotEl.classList.toggle('is-hovering', hovering);
      dotEl.classList.toggle('is-pressed', pressed);
    };

    const animate = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      if (dotEl) {
        dotEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringEl) {
        ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        ringX = targetX;
        ringY = targetY;
        visible = true;
      }

      const target = e.target as HTMLElement | null;
      onText = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
      hovering = !onText && Boolean(target?.closest(INTERACTIVE_SELECTOR));
      syncState();
    };

    const handleDown = () => {
      pressed = true;
      syncState();
    };

    const handleUp = () => {
      pressed = false;
      syncState();
    };

    const handleLeave = () => {
      visible = false;
      syncState();
    };

    const handleEnter = () => {
      visible = true;
      syncState();
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="print:hidden">
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}
