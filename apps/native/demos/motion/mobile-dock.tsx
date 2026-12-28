import { StyleSheet, View } from 'react-native';
import { Dock } from '../../../../registry/native/components/mobile-dock';
import { Ionicons } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const DOCK_ITEMS = [
  { icon: 'chatbubble-outline', label: 'Chat', tint: palette.hex5865f2 },
  { icon: 'sparkles', label: 'Assistant', tint: palette.hexd97757 },
  { icon: 'musical-notes-outline', label: 'Music', tint: palette.hex1db954 },
  { icon: 'videocam-outline', label: 'Video', tint: palette.hex34c759 },
  { icon: 'code-slash-outline', label: 'Code', tint: palette.hex000 },
] as const;
const _SIZE = 40;
const _PEAK_SIZE = _SIZE * 2;
const _GAP = 5;
const _SPREAD = Math.ceil(_SIZE / 20);
const _HEIGHT = Math.round(_SIZE * 1.3);
export default function MobileDockScreen() {
  return (
    <Showcase>
      <View style={styles.wrapper}>
        <Dock
          size={_SIZE}
          peakSize={_PEAK_SIZE}
          gap={_GAP}
          spread={_SPREAD}
          showTip
          style={{
            borderRadius: 1000,
          }}
          height={_HEIGHT}
        >
          <Dock.Items>
            {DOCK_ITEMS.map((item, _: number) => (
              <Dock.Item key={_.toString()}>
                <Dock.Item.Image useBackgroundColor>
                  <View style={[styles.image, { backgroundColor: item.tint }]}>
                    <Ionicons name={item.icon} size={20} color={palette.hexffffff} />
                  </View>
                </Dock.Item.Image>
                <Dock.Item.Label>{item.label}</Dock.Item.Label>
              </Dock.Item>
            ))}
          </Dock.Items>
        </Dock>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
  },
  image: {
    width: 35,
    height: 35,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
