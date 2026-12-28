import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { Button, confetti } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';

export function ConfettiShowcase() {
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={1.8}>
        <Button
          className="self-center"
          onPress={() => {
            confetti();
            if (haptics) {
              void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
          }}
        >
          Celebrate
        </Button>
      </DemoSmall>
    </DemoSection>
  );
}
