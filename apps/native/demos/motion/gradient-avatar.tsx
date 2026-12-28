import { StyleSheet, Text, View } from 'react-native';
import { GradientAvatar } from '../../../../registry/native/components/gradient-avatar';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const NAMES = ['Ada', 'Tunde', 'Mira', 'Kofi', 'Lena', 'Sam'];

export default function GradientAvatarScreen() {
  return (
    <Showcase>
      <View style={styles.content}>
        <GradientAvatar token="OneKit" size={160} />
        <View style={styles.grid}>
          {NAMES.map((name) => (
            <View key={name} style={styles.person}>
              <GradientAvatar token={name} size={76} />
              <Text style={styles.name}>{name}</Text>
            </View>
          ))}
        </View>
      </View>
    </Showcase>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 40 },
  grid: { width: 300, flexDirection: 'row', flexWrap: 'wrap', rowGap: 22 },
  person: { width: 100, alignItems: 'center', gap: 8 },
  name: { color: palette.hex8a8a8a, fontSize: 14 },
});
