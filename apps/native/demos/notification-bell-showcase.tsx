import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform } from 'react-native';
import { Button, NotificationBell } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';

export function NotificationBellShowcase() {
  const [count, setCount] = useState(0);
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={2.2}>
        <NotificationBell
          count={count}
          onCountChange={(next) => {
            setCount(next);
            if (haptics) void Haptics.selectionAsync();
          }}
        />
        <Button
          variant="secondary"
          onPress={() => {
            setCount((value) => value + 1);
            // The bell rings with a warning-style double tap.
            if (haptics) {
              void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            }
          }}
        >
          Notify
        </Button>
      </DemoSmall>
    </DemoSection>
  );
}
