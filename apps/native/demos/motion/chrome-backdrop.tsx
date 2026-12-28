import { useWindowDimensions } from 'react-native';
import { ChromeBackdrop } from '../../../../registry/native/components/chrome-backdrop';
import { palette } from '../../../../registry/native/styles/colors';
import { BackdropScreen } from './backdrop-screen';

export default function ChromeBackdropScreen() {
  const { width, height } = useWindowDimensions();
  return (
    <BackdropScreen title="Chrome backdrop" about="Liquid chrome flowing behind your screen.">
      <ChromeBackdrop
        width={width}
        height={height}
        variant="pool"
        baseOpacity={1}
        asChild={false}
        grain={0.15}
        speed={5}
        borderRadius={0}
        accentColor={palette.hex000}
        baseColor={palette.hexa173ff}
      />
    </BackdropScreen>
  );
}
