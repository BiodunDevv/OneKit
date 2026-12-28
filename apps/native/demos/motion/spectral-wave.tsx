import { useWindowDimensions, View } from 'react-native';
import { SpectralWave } from '../../../../registry/native/components/spectral-wave';
import { palette } from '../../../../registry/native/styles/colors';
import { BackdropScreen } from './backdrop-screen';

export default function SpectralWaveScreen() {
  const { width, height } = useWindowDimensions();
  return (
    <BackdropScreen title="Spectral wave" about="Waves of colour roll across the surface.">
      <SpectralWave
        width={width}
        height={height}
        wavelengthOffset={520}
        wavelengthRange={28}
        borderRadius={0}
        borderWidth={0}
        borderColor={palette.hex000}
        timeScale={1}
        scale={0.7}
        asChild
      >
        <View />
      </SpectralWave>
    </BackdropScreen>
  );
}
