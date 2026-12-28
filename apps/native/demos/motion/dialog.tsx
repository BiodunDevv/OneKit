import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Dialog } from '../../../../registry/native/components/dialog';
import { Feather } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

type Direction = 'top' | 'bottom' | 'left' | 'right';
const DIRECTIONS: Direction[] = ['top', 'bottom', 'left', 'right'];
export default function DialogScreen() {
  const [from, setFrom] = useState<Direction>('top');
  const [controlled, setControlled] = useState(false);
  return (
    <Showcase>
      <View style={styles.content}>
        <View style={styles.row}>
          {DIRECTIONS.map((direction) => (
            <Pressable
              key={direction}
              onPress={() => setFrom(direction)}
              style={[styles.chip, from === direction && styles.chipActive]}
            >
              <Text style={[styles.chipText, from === direction && styles.chipTextActive]}>
                {direction}
              </Text>
            </Pressable>
          ))}
        </View>

        <Dialog.Root theme="dark">
          <Dialog.Trigger>
            <View style={styles.trigger}>
              <Feather name="trash-2" size={16} color={palette.hexf6f3ec} />
              <Text style={styles.triggerText}>Delete item</Text>
            </View>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay intensity={32} />

            <Dialog.Content from={from}>
              <Dialog.Header>
                <Dialog.Title>Delete item?</Dialog.Title>
                <Dialog.Description>
                  This permanently removes the item and everything attached to it. This action
                  cannot be undone.
                </Dialog.Description>
              </Dialog.Header>

              <Dialog.Footer>
                <Dialog.Close asChild>
                  <Pressable style={[styles.btn, styles.cancelBtn]}>
                    <Text style={styles.cancelText}>Cancel</Text>
                  </Pressable>
                </Dialog.Close>

                <Dialog.Close asChild>
                  <Pressable style={[styles.btn, styles.deleteBtn]}>
                    <Text style={styles.deleteText}>Delete</Text>
                  </Pressable>
                </Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        <Dialog.Root open={controlled} onOpenChange={setControlled} theme="light">
          <Dialog.Trigger>
            <View style={[styles.trigger, styles.triggerGhost]}>
              <Feather name="sun" size={16} color={palette.hex9a958a} />
              <Text style={styles.triggerGhostText}>Light, controlled</Text>
            </View>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay />

            <Dialog.Content from={from}>
              <View style={styles.headerRow}>
                <Dialog.Header>
                  <Dialog.Title>Weekly digest</Dialog.Title>
                  <Dialog.Description>
                    Open state lives in the screen, so anything can drive it.
                  </Dialog.Description>
                </Dialog.Header>
                <Dialog.Close />
              </View>

              <Dialog.Footer>
                <Pressable
                  onPress={() => setControlled(false)}
                  style={[styles.btn, styles.deleteBtn]}
                >
                  <Text style={styles.deleteText}>Got it</Text>
                </Pressable>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 12,
    height: 30,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.hex171716,
  },
  chipActive: {
    backgroundColor: palette.hex2b2a25,
  },
  chipText: {
    color: palette.rgba_154_149_138_0d72,
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextActive: {
    color: palette.hexf6f3ec,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    height: 42,
    borderRadius: 14,
    backgroundColor: palette.hex2b2a25,
  },
  triggerGhost: {
    backgroundColor: 'transparent',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.rgba_246_243_236_0d14,
  },
  triggerText: {
    color: palette.hexf6f3ec,
    fontSize: 14,
    fontWeight: '600',
  },
  triggerGhostText: {
    color: palette.hex9a958a,
    fontSize: 14,
    fontWeight: '600',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    height: 38,
    borderRadius: 12,
  },
  cancelBtn: {
    backgroundColor: palette.rgba_255_255_255_0d08,
  },
  cancelText: {
    color: palette.hexd4d4d8,
    fontSize: 14,
    fontWeight: '600',
  },
  deleteBtn: {
    backgroundColor: palette.hexdc2626,
  },
  deleteText: {
    color: palette.hexffffff,
    fontSize: 14,
    fontWeight: '600',
  },
});
