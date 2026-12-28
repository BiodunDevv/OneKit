import { useWindowDimensions, View } from 'react-native';
import EnergyOrb from '../../../../registry/native/components/energy-orb';
import { palette } from '../../../../registry/native/styles/colors';
import { BackdropScreen } from './backdrop-screen';

export default function EnergyOrbScreen() {
  const { width, height } = useWindowDimensions();
  return (
    <BackdropScreen title="Orb" about="A glowing ball of moving light.">
      <View style={{ marginTop: height * 0.16 }}>
        <EnergyOrb
          width={width * 0.95}
          height={width * 0.95}
          intensity={0.8}
          colors={[palette.hexfff3b0, palette.hexffd166, palette.hexffb703, palette.hexfb8500]}
        />
      </View>
    </BackdropScreen>
  );
}
