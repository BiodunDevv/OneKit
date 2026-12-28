import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { confetti, FollowButton } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';

export function FollowButtonShowcase() {
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={2.2}>
        <FollowButton
          name="Maya"
          onFollowingChange={(following) => {
            if (following) confetti({ count: 70 });
            if (!haptics) return;
            void Haptics.impactAsync(
              following ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light,
            );
          }}
        />
      </DemoSmall>
    </DemoSection>
  );
}
