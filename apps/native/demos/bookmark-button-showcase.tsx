import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { BookmarkButton, confetti } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';

// The ribbon lands with a firm tap; lifting it out is lighter.
function feel(saved: boolean) {
  if (saved) confetti({ count: 50 });
  if (!haptics) return;
  void Haptics.impactAsync(
    saved ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light,
  );
}

export function BookmarkButtonShowcase() {
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={2.4}>
        <BookmarkButton name="this article" onSavedChange={feel} />
        <BookmarkButton showLabel={false} name="this article" onSavedChange={feel} />
      </DemoSmall>
    </DemoSection>
  );
}
