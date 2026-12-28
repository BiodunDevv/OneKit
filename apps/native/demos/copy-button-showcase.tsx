import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { CopyButton } from '../kit';
import { DemoSection, DemoSmall } from './demo';

const haptics = Platform.OS !== 'web';
const TEXT = 'npx shadcn add @onekit/native-copy-button';

// Copies, then confirms with a success tap once the text is on the clipboard.
async function copy() {
  await Clipboard.setStringAsync(TEXT);
  if (haptics) {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }
}

export function CopyButtonShowcase() {
  return (
    <DemoSection className="items-center">
      <DemoSmall scale={2.4}>
        <CopyButton onCopy={copy} />
        <CopyButton showLabel onCopy={copy} />
      </DemoSmall>
    </DemoSection>
  );
}
