import { useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import {
  DistortionWave,
  type ViewInstance,
} from '../../../registry/native/components/distortion-wave';
import { DemoSection, DemoStatus } from './demo';

export function DistortionWaveShowcase() {
  const [sent, setSent] = useState(false);
  const button = useRef<ViewInstance>(null);

  return (
    <DemoSection title="Send">
      <DemoStatus>{sent ? 'Sent.' : 'Not sent yet.'}</DemoStatus>
      <DistortionWave
        revealed={sent}
        source={button}
        scale={0.8}
        style={{ height: 260, borderRadius: 24, overflow: 'hidden' }}
        revealedContent={
          <View className="flex-1 justify-center bg-surface p-6">
            <Text className="text-2xl font-semibold text-foreground">Sent to Amara</Text>
            <Text className="mt-1 text-sm text-muted">It should arrive in a few minutes.</Text>
          </View>
        }
        overlay={
          <View className="absolute inset-x-4 bottom-4">
            <Pressable
              ref={button}
              accessibilityRole="button"
              onPress={() => setSent((value) => !value)}
              className="h-12 items-center justify-center rounded-full bg-primary"
            >
              <Text className="font-medium text-on-primary">
                {sent ? 'Start again' : 'Send the money'}
              </Text>
            </Pressable>
          </View>
        }
      >
        <View className="flex-1 bg-surface p-6">
          <Text className="text-sm text-muted">You are sending</Text>
          <Text className="mt-6 text-4xl font-semibold text-foreground">₦25,000</Text>
          <Text className="mt-1 text-sm text-muted">To Amara, for the studio rent.</Text>
        </View>
      </DistortionWave>
    </DemoSection>
  );
}
