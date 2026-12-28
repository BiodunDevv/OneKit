import { useWindowDimensions, View } from 'react-native';
import { NebulaOrb } from '../../../../registry/native/components/nebula-orb';
import { palette } from '../../../../registry/native/styles/colors';
import { BackdropScreen } from './backdrop-screen';

export default function NebulaOrbScreen() {
  const { width, height } = useWindowDimensions();
  return (
    <BackdropScreen title="Nebula orb" about="Smoke and light turning inside a sphere.">
      <View style={{ marginTop: height * 0.18 }}>
        <NebulaOrb size={width * 0.82} color={palette.hex1a73f2} />
      </View>
    </BackdropScreen>
  );
}
