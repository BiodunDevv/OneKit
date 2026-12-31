'use client';

import { useEffect, useState } from 'react';

/** The time, signal and battery along the top of a phone screen. */
export function Iphone17ProStatusBar() {
  const [time, setTime] = useState('9:41');

  useEffect(() => {
    const read = () =>
      setTime(
        new Date()
          .toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
          .replace(/\s?[AP]\.?M\.?/i, ''),
      );
    read();
    const tick = setInterval(read, 1000);
    return () => clearInterval(tick);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="flex h-[54px] items-center justify-between px-8 pt-1 text-foreground"
    >
      <span className="w-20 text-center font-semibold text-[17px] tabular-nums">{time}</span>
      <svg aria-hidden="true" width="78" height="13" viewBox="0 0 78 13" fill="currentColor">
        <path d="M0 9h3v4H0zM5 6h3v7H5zM10 3h3v10h-3zM15 0h3v13h-3z" />
        <path d="M33 2c3.2 0 6.1 1.2 8.3 3.3l-1.7 1.8a9.4 9.4 0 0 0-13.2 0l-1.7-1.8A11.8 11.8 0 0 1 33 2Zm0 4.6c2 0 3.7.7 5 2L33 13l-5-4.4a7 7 0 0 1 5-2Z" />
        <rect
          x="50.5"
          y=".5"
          width="24"
          height="12"
          rx="3.5"
          fill="none"
          stroke="currentColor"
          opacity=".4"
        />
        <rect x="52" y="2" width="21" height="9" rx="2" />
        <path d="M76 4.5v4c1-.3 1.6-1.1 1.6-2s-.6-1.7-1.6-2Z" opacity=".4" />
      </svg>
    </div>
  );
}
