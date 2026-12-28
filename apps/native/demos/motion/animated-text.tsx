import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AnimatedText from '../../../../registry/native/components/animated-text';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App() {
  const TEXTS: string[] = [
    'Do you like this?',
    "Isn't it awesome?",
    'OneKit makes it easy.',
    'Enjoy using OneKit!',
  ];
  const [text, setText] = useState<string>(TEXTS[0]);
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % TEXTS.length;
      setText(TEXTS[index]);
    }, 1500);
    return () => clearInterval(interval);
  }, []);
  return (
    <Showcase>
      <View style={styles.container}>
        <View>
          <AnimatedText
            text={text}
            animationConfig={{
              spring: {
                damping: 15,
                stiffness: 210,
                mass: 1,
              },
              characterDelay: 15,
              maxBlurIntensity: 50,
            }}
            enterFrom={{
              opacity: 0,
              translateY: 55,
              scale: 0.2,
              rotate: 0,
            }}
            exitFrom={{
              opacity: 1,
              translateY: 0,
              scale: 1,
              rotate: 0,
            }}
            style={{
              color: palette.hexfff,
              fontSize: 30,
            }}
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    padding: 24,
    backgroundColor: palette.rgba_0_0_0_0d5,
  },
  year: {
    fontSize: 13,
    color: palette.rgba_255_255_255_0d6,
    marginBottom: 6,
  },
  name: {
    fontSize: 20,
    color: palette.hexfff,
    marginBottom: 4,
  },
  artist: {
    fontSize: 15,
    color: palette.rgba_255_255_255_0d7,
  },
});
