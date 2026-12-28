import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DustText } from '../../../../registry/native/components/dust-text';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function DustTextScreen() {
  const [visible, setVisible] = useState<boolean>(true);
  return (
    <Showcase>
      <View style={styles.content}>
        <DustText
          visible={visible}
          shape="square"
          colors={[palette.hexffffff, palette.hexffd166, palette.hexefeae8, palette.hexefebec]}
          density={18}
          stagger={0}
          touchForce={0.3}
          style={styles.hero}
        >
          okkkk
        </DustText>

        <Pressable style={styles.button} onPress={() => setVisible((prev) => !prev)}>
          <Text style={styles.label}>{visible ? 'Dissolve' : 'Form'}</Text>
        </Pressable>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 32,
    paddingHorizontal: 16,
  },
  hero: {
    height: 500,
  },
  button: {
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: palette.hex1995fa,
  },
  label: {
    color: palette.hexfff,
    fontSize: 15,
    fontWeight: '600',
  },
});
