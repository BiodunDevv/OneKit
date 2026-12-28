import { useWindowDimensions } from 'react-native';
import { GrainyGradient } from '../../../../registry/native/components/grainy-gradient';
import { BackdropScreen } from './backdrop-screen';

export default function GrainyGradientScreen() {
  const { width, height } = useWindowDimensions();
  return (
    <BackdropScreen title="Grainy gradient" about="Soft colour with a fine film grain.">
      <GrainyGradient width={width} height={height} />
    </BackdropScreen>
  );
}
