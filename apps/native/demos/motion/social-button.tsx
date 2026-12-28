import { StyleSheet, View } from 'react-native';
import {
  SocialButton,
  type TSocialProvider,
} from '../../../../registry/native/components/social-button';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const PROVIDERS: TSocialProvider[] = ['google', 'apple', 'github', 'x'];
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <View style={styles.stack}>
          {PROVIDERS.map((provider) => (
            <SocialButton
              key={provider}
              provider={provider}
              fullWidth
              labelWidth={168}
              radius={14}
              onPress={() => {}}
            >
              <SocialButton.Icon />
              <SocialButton.Label />
            </SocialButton>
          ))}
        </View>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stack: {
    width: 300,
    gap: 12,
  },
});
