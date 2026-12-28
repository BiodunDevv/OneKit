import { useWindowDimensions } from 'react-native';
import Aurora from '../../../../registry/native/components/aurora';
import { BackdropScreen } from './backdrop-screen';

export default function AuroraScreen() {
  const { width, height } = useWindowDimensions();
  return (
    <BackdropScreen
      title="Gradient background"
      about="Slow bands of light drift behind your content."
    >
      <Aurora width={width} height={height * 0.55} />
    </BackdropScreen>
  );
}
