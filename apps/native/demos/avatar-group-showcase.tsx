import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Platform, View } from 'react-native';
import { initialWindowMetrics } from 'react-native-safe-area-context';
import { AvatarGroup, type AvatarGroupMember } from '../kit';
import { DemoSection, DemoStatus } from './demo';

const haptics = Platform.OS !== 'web';
// The device's own inset: the sheet covers the tab bar.
const BOTTOM = initialWindowMetrics?.insets.bottom ?? 0;
const TOP = initialWindowMetrics?.insets.top ?? 0;

const MEMBERS: AvatarGroupMember[] = [
  { id: 'maya', name: 'Maya Chen' },
  { id: 'leo', name: 'Leo Hart' },
  { id: 'ines', name: 'Ines Duarte' },
  { id: 'sam', name: 'Sam Okafor' },
  { id: 'noah', name: 'Noah Berg' },
  { id: 'aria', name: 'Aria Patel' },
  { id: 'zoe', name: 'Zoe Laurent' },
  { id: 'kai', name: 'Kai Moreno' },
  { id: 'lena', name: 'Lena Fischer' },
  { id: 'omar', name: 'Omar Haddad' },
];

function tick(member: AvatarGroupMember | null) {
  if (haptics && member) void Haptics.selectionAsync();
}

export function AvatarGroupShowcase() {
  const [status, setStatus] = useState('Hold the row and slide, or tap +6.');

  return (
    <View className="gap-5">
      <DemoSection title="Large">
        <DemoStatus>{status}</DemoStatus>
        <View className="pt-8">
          <AvatarGroup
            members={MEMBERS}
            size="lg"
            labels={{ label: 'Project members' }}
            onScrub={tick}
            onMemberPress={(member) => setStatus(`Opened ${member.name}.`)}
            topInset={TOP}
            bottomInset={BOTTOM}
          />
        </View>
      </DemoSection>
      <DemoSection title="Medium, five shown">
        <View className="pt-8">
          <AvatarGroup
            members={MEMBERS.slice(0, 7)}
            max={5}
            onScrub={tick}
            topInset={TOP}
            bottomInset={BOTTOM}
          />
        </View>
      </DemoSection>
      <DemoSection title="Small, no overflow">
        <View className="pt-8">
          <AvatarGroup members={MEMBERS.slice(4, 7)} size="sm" onScrub={tick} />
        </View>
      </DemoSection>
    </View>
  );
}
