'use client';

import 'lenis/dist/lenis.css';
import Lenis from 'lenis';
import { useEffect } from 'react';
import { useStill } from './still';

export function Glide() {
  const still = useStill();

  useEffect(() => {
    if (still) return;
    const lenis = new Lenis({
      autoRaf: true,
      autoToggle: true,
      allowNestedScroll: true,
      anchors: true,
      lerp: 0.1,
      smoothKeyboard: true,
      stopInertiaOnNavigate: true,
    });
    const settle = () => {
      if (lenis.isScrolling === 'smooth') lenis.scrollTo(lenis.animatedScroll, { immediate: true });
    };
    addEventListener('click', settle, true);
    return () => {
      removeEventListener('click', settle, true);
      lenis.destroy();
    };
  }, [still]);

  return null;
}
