import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { FadeText } from '../../../../registry/native/components/fade-text';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default function App(): React.JSX.Element {
  const INPUTS: string[] = [
    'OneKit is awesome!',
    'UI components made easy.',
    'Build stunning apps fast.',
    'Customizable and flexible.',
    'Join the OneKit community!',
  ];
  return (
    <Showcase>
      <GestureHandlerRootView style={styles.container}>
        <FadeText
          inputs={INPUTS}
          duration={3500}
          wordDelay={300}
          blurIntensity={[30, 20, 0]}
          scaleRange={[0.98, 1]}
          blurTint="systemUltraThinMaterialDark"
          textAlign="left"
          style={{
            fontSize: 20,
          }}
        />
      </GestureHandlerRootView>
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
  card: {
    backgroundColor: palette.rgba_255_255_255_0d08,
    borderRadius: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: palette.hexfff,
    fontSize: 17,
    fontWeight: '600',
  },
  subtitle: {
    color: palette.rgba_255_255_255_0d6,
    fontSize: 13,
    marginTop: 2,
  },
  body: {
    marginTop: 12,
    color: palette.rgba_255_255_255_0d75,
    fontSize: 14,
    lineHeight: 20,
  },
  trigger: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: palette.rgba_255_255_255_0d12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menu: {
    backgroundColor: palette.hexfff,
  },
  itemText: {
    fontSize: 15,
    color: palette.hex111,
  },
  destructive: {
    color: palette.hexdc2626,
  },
});
