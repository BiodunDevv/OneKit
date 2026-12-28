import { useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import AnimatedInputBar from '../../../../registry/native/components/animated-input-bar';
import { Ionicons } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const PLACEHOLDERS: string[] = [
  'Share your thoughts...',
  "What's on your mind?",
  'Type something interesting...',
  'Express yourself here...',
];
export default function App() {
  const [text, setText] = useState<string>('');
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.inputContainer}>
          <Ionicons
            name="add"
            size={18}
            color={palette.hexfff}
            style={{
              marginLeft: 10,
            }}
          />
          <View style={styles.divider} />
          <AnimatedInputBar
            placeholders={PLACEHOLDERS}
            value={text}
            characterDelayIncrement={12}
            animationInterval={1200}
            onChangeText={setText}
            selectionColor={palette.hex353535}
            placeholderStyle={{}}
          />
        </View>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex000,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainer: {
    width: Dimensions.get('window').width - 50,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.hex111,
    paddingHorizontal: 16,
    borderRadius: 96,
    height: 46,
  },
  divider: {
    width: 0.4,
    backgroundColor: palette.hex6e6e6e,
    height: 18,
    marginLeft: 18,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: palette.hexfff,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
  },
  btnText: {
    fontSize: 17,
    fontWeight: '600',
    color: palette.hex000,
  },
});
