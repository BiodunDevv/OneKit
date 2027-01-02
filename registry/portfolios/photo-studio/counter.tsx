'use client';

import { useEffect, useRef } from 'react';

const all = 36;

export function Counter() {
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let request = 0;
    const draw = () => {
      request = 0;
      const far = document.documentElement.scrollHeight - innerHeight;
      const part = far > 0 ? Math.min(1, Math.max(0, scrollY / far)) : 0;
      if (box.current) box.current.textContent = `${1 + Math.round(part * (all - 1))}`;
    };
    const ask = () => {
      if (!request) request = requestAnimationFrame(draw);
    };
    draw();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(request);
      removeEventListener('scroll', ask);
      removeEventListener('resize', ask);
    };
  }, []);

  return (
    <span
      aria-hidden="true"
      className="flex h-7 items-center rounded-md bg-foreground px-2 font-medium text-background text-xs tabular-nums"
    >
      <span ref={box} className="inline-block w-[2ch] text-end">
        1
      </span>
      <span className="opacity-80">/{all}</span>
    </span>
  );
}
