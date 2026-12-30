'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import type { GlassViewHandle, GlassViewSpec } from './runtime';

export function useGlassCanvas(spec: GlassViewSpec) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const specRef = useRef(spec);
  specRef.current = spec;
  const handle = useRef<GlassViewHandle | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    import('./runtime')
      .then(({ getGlassRuntime }) => getGlassRuntime(specRef.current))
      .then((runtime) =>
        runtime.createView(
          canvas,
          () => specRef.current,
          (gone) => !disposed && setFailed(gone),
        ),
      )
      .then((view) => {
        if (disposed) view.dispose();
        else handle.current = view;
      })
      .catch((error) => {
        console.warn('Liquid glass renderer unavailable', error);
        if (!disposed) setFailed(true);
      });
    return () => {
      disposed = true;
      handle.current?.dispose();
      handle.current = null;
    };
  }, []);

  useEffect(() => {
    handle.current?.invalidate();
  });

  const invalidate = useCallback(() => handle.current?.invalidate(), []);
  return { canvasRef, invalidate, failed };
}
