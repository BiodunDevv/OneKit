import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { confetti, StarRating } from '../kit';
import { DemoSection } from './demo';

const haptics = Platform.OS !== 'web';

export function StarRatingShowcase() {
  return (
    <DemoSection className="flex-row justify-center">
      <StarRating
        // A tick for each star the finger crosses.
        onValueChange={() => {
          if (haptics) void Haptics.selectionAsync();
        }}
        onValueCommit={(value) => {
          if (value === 5) confetti({ count: 90 });
        }}
        size={52}
        gap={10}
        accessibilityLabel="Rating"
      />
    </DemoSection>
  );
}
