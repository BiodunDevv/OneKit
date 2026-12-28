import { makeImageFromView, type SkImage } from '@shopify/react-native-skia';
import type { ComponentRef, RefObject } from 'react';
import { Platform, type View } from 'react-native';
import type { ShockwaveValue } from './types';

async function snapshotPair(
  fromRef: RefObject<ComponentRef<typeof View>>,
  toRef: RefObject<ComponentRef<typeof View>>,
  prev: ShockwaveValue,
  next: ShockwaveValue,
): Promise<{
  from: SkImage;
  to: SkImage;
} | null> {
  const fromImg = Platform.OS === 'web' ? null : await makeImageFromView(fromRef as never);
  const toImg = Platform.OS === 'web' ? null : await makeImageFromView(toRef as never);
  if (!fromImg || !toImg) return null;
  const fromSnapshot = prev === 'from' ? fromImg : toImg;
  const toSnapshot = next === 'from' ? fromImg : toImg;
  return { from: fromSnapshot, to: toSnapshot };
}

export { snapshotPair };
