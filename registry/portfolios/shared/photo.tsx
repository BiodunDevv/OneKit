'use client';

import { type ComponentProps, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface PhotoInfo {
  src: string;
  about: string;
}

const widths = [160, 320, 480, 800, 1200, 1800, 2400];

export const photoAt = (src: string, width: number) =>
  src.startsWith('photo-')
    ? `https://images.unsplash.com/${src}?auto=format&fit=crop&w=${width}&q=75`
    : src;

export interface PhotoProps extends Omit<ComponentProps<'img'>, 'src' | 'alt'> {
  photo: PhotoInfo;
  first?: boolean;
  waiting?: string;
}

export function Photo({
  photo,
  first,
  waiting = 'opacity-0',
  sizes = '100vw',
  className,
  ref,
  ...props
}: PhotoProps) {
  const image = useRef<HTMLImageElement>(null);
  const [waits, setWaits] = useState(false);
  const stock = photo.src.startsWith('photo-');

  useEffect(() => {
    const node = image.current;
    if (!node || node.complete) return;
    setWaits(true);
    const show = () => setWaits(false);
    node.addEventListener('load', show);
    node.addEventListener('error', show);
    return () => {
      node.removeEventListener('load', show);
      node.removeEventListener('error', show);
    };
  }, []);

  return (
    // biome-ignore lint/performance/noImgElement: it also has to work outside Next.js
    <img
      {...props}
      ref={(node) => {
        image.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      src={photoAt(photo.src, 1200)}
      srcSet={
        stock
          ? widths.map((width) => `${photoAt(photo.src, width)} ${width}w`).join(', ')
          : undefined
      }
      sizes={stock ? sizes : undefined}
      alt={photo.about}
      loading={first ? 'eager' : 'lazy'}
      fetchPriority={first ? 'high' : undefined}
      decoding="async"
      className={cn(
        'size-full object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none',
        className,
        waits && waiting,
      )}
    />
  );
}
