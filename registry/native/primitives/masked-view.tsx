import Masked from '@react-native-masked-view/masked-view';
import type { ComponentType, ReactElement, ReactNode } from 'react';
import type { ViewProps } from 'react-native';

export const MaskedView = Masked as unknown as ComponentType<
  ViewProps & { maskElement: ReactElement; children?: ReactNode }
>;
