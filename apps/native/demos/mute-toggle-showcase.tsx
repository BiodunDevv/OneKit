import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { MuteToggle } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';

export function MuteToggleShowcase() {
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={3}>
        <MuteToggle
          onMutedChange={(muted) => {
            if (!haptics) return;
            void Haptics.impactAsync(
              muted ? Haptics.ImpactFeedbackStyle.Rigid : Haptics.ImpactFeedbackStyle.Soft,
            );
          }}
          accessibilityLabel="Mute"
        />
      </DemoSmall>
    </DemoSection>
  );
}
