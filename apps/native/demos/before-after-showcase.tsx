import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform, Text, View } from 'react-native';
import { BeforeAfter } from '../../../registry/native/components/before-after';
import { art } from './art';
import { DemoSection } from './demo';

const haptics = Platform.OS !== 'web';

const photo = (id: string, extra = '') => art(id, extra);

const LAKE = 'photo-1470770841072-f978cf4d019e';
const CITY = 'photo-1477959858617-67f85cf4f1df';

export function BeforeAfterShowcase() {
  const [value, setValue] = useState(35);

  return (
    <View className="gap-5">
      <DemoSection title="Color grade">
        <BeforeAfter
          before={photo(LAKE, '&sat=-100&con=-20')}
          after={photo(LAKE)}
          labels={{ label: 'Lake cabin, before and after colour' }}
          onGrab={() => {
            if (haptics) void Haptics.selectionAsync();
          }}
          onEdge={() => {
            if (haptics) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }}
        />
      </DemoSection>
      <DemoSection title="Controlled">
        <BeforeAfter
          value={value}
          onValueChange={setValue}
          hint={false}
          aspectRatio={4 / 3}
          before={photo(CITY, '&blur=200&sat=-40')}
          after={photo(CITY)}
          labels={{ label: 'Glass building, soft and sharp' }}
        />
        <View className="flex-row items-center justify-between px-1">
          <Text className="text-sm text-muted">Before</Text>
          <Text
            className="text-sm font-medium text-foreground"
            style={{ fontVariant: ['tabular-nums'] }}
          >
            {Math.round(value)}%
          </Text>
        </View>
      </DemoSection>
    </View>
  );
}
