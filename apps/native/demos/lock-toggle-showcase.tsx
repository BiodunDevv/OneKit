import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { LockToggle } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';

// A heavy knock as the shackle seats; a light one as it pops open.
function feel(locked: boolean) {
  if (!haptics) return;
  void Haptics.impactAsync(
    locked ? Haptics.ImpactFeedbackStyle.Heavy : Haptics.ImpactFeedbackStyle.Light,
  );
}

export function LockToggleShowcase() {
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={2.4}>
        <LockToggle onLockedChange={feel} />
        <LockToggle showLabel={false} onLockedChange={feel} />
      </DemoSmall>
    </DemoSection>
  );
}
