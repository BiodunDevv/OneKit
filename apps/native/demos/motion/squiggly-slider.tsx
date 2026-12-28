import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SquigglySlider } from '../../../../registry/native/components/squiggly-slider';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';
export default () => {
  const [v, setV] = useState<number>(0);
  const { width } = useWindowDimensions();
  useEffect(() => {
    const interval = setInterval(() => {
      setV((prev) => (prev >= 1 ? 0 : prev + 0.001));
    }, 100);
    return () => clearInterval(interval);
  }, []);
  const insets = useSafeAreaInsets();
  return (
    <Showcase>
      <GestureHandlerRootView
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <SquigglySlider
          value={v}
          onValueChange={setV}
          width={width}
          thumbColor={palette.hexfff}
          activeColor={palette.hexfff}
          inactiveColor={palette.rgba_255_255_255_0d3}
          amplitude={4}
          speed={1}
        />
      </GestureHandlerRootView>
    </Showcase>
  );
};
