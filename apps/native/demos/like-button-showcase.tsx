import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { confetti, LikeButton } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';

// A firm tap on like, a lighter one on unlike.
function feel(liked: boolean) {
  if (liked) confetti({ count: 50 });
  if (!haptics) return;
  void Haptics.impactAsync(
    liked ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light,
  );
}

export function LikeButtonShowcase() {
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={3}>
        <LikeButton count={128} onLikedChange={feel} />
        <LikeButton onLikedChange={feel} />
      </DemoSmall>
    </DemoSection>
  );
}
