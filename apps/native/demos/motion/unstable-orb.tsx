import { useWindowDimensions, View } from 'react-native';
import { UnstableOrb } from '../../../../registry/native/components/unstable-orb';
import { palette } from '../../../../registry/native/styles/colors';
import { BackdropScreen } from './backdrop-screen';

export default function UnstableOrbScreen() {
  const { width, height } = useWindowDimensions();
  return (
    <BackdropScreen title="Unstable orb" about="A restless sphere of colour.">
      <View style={{ marginTop: height * 0.2 }}>
        <UnstableOrb
          intensity={0.6}
          colorShift={10}
          style={{ width: width * 1.5, height: width * 0.75 }}
          colors={[palette.hexed5d1f, palette.hexffd84d, palette.hex9c4f03]}
        />
      </View>
    </BackdropScreen>
  );
}
