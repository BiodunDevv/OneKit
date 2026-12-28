import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { DisclosureGroup } from '../../../../registry/native/components/disclosure-group';
import { SymbolView } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  const OPTIONS = [
    { label: 'Edit', icon: 'pencil' },
    { label: 'Duplicate', icon: 'doc.on.doc' },
    { label: 'Share', icon: 'square.and.arrow.up' },
    { label: 'Delete', icon: 'trash', destructive: true },
  ];
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <View style={styles.card}>
          <DisclosureGroup>
            <DisclosureGroup.Trigger
              showChevron={false}
              contentContainerStyle={styles.triggerContent}
            >
              <View style={styles.triggerLeft}>
                <Text style={[styles.triggerText, true && {}]}>More Options</Text>
              </View>
              <SymbolView name="chevron.down" size={14} tintColor={palette.hex555} />
            </DisclosureGroup.Trigger>

            <DisclosureGroup.Items maxHeight={300} scrollable={false} useBlur>
              {OPTIONS.map((option, index) => (
                <DisclosureGroup.Item
                  key={index}
                  onPress={() => console.log(option.label)}
                  style={styles.item}
                >
                  <SymbolView
                    name={option.icon as any}
                    size={18}
                    tintColor={option.destructive ? palette.hexff453a : palette.hexfff}
                  />
                  <Text
                    style={[
                      styles.itemText,
                      option.destructive && styles.destructiveText,
                      true && {},
                    ]}
                  >
                    {option.label}
                  </Text>
                </DisclosureGroup.Item>
              ))}
            </DisclosureGroup.Items>
          </DisclosureGroup>
        </View>
      </GestureHandlerRootView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    justifyContent: 'center',
    padding: 12,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 100,
    gap: 0,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: palette.hexfff,
  },
  subtitle: {
    fontSize: 15,
    color: palette.hex555,
  },
  card: {
    backgroundColor: palette.hex141414,
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 20,
  },
  triggerContent: {
    padding: 16,
  },
  triggerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  triggerText: {
    fontSize: 16,
    fontWeight: '500',
    color: palette.hexfff,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: palette.hex1a1a1a,
    borderRadius: 12,
    marginBottom: 6,
  },
  itemText: {
    fontSize: 15,
    color: palette.hexfff,
  },
  destructiveText: {
    color: palette.hexff453a,
  },
});
