import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform } from 'react-native';
import { AddToCart, confetti } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';

export function AddToCartShowcase() {
  const [quantity, setQuantity] = useState(0);
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={2}>
        <AddToCart
          quantity={quantity}
          max={9}
          onQuantityChange={(next) => {
            if (quantity === 0 && next > 0) confetti({ count: 70 });
            if (haptics) {
              // A firm drop into the cart, a tick per step, a buzz on remove.
              if (quantity === 0) {
                void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              } else if (next === 0) {
                void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
              } else {
                void Haptics.selectionAsync();
              }
            }
            setQuantity(next);
          }}
        />
      </DemoSmall>
    </DemoSection>
  );
}
