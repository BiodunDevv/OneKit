import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { confetti, UpvoteButton } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';

function feel(voted: boolean) {
  if (voted) confetti({ count: 50 });
  if (!haptics) return;
  void Haptics.impactAsync(
    voted ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light,
  );
}

export function UpvoteButtonShowcase() {
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={2.4}>
        <UpvoteButton count={412} onVotedChange={feel} />
        <UpvoteButton count={27} orientation="horizontal" onVotedChange={feel} />
      </DemoSmall>
    </DemoSection>
  );
}
