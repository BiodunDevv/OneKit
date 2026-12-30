import type { StyleProp, ViewStyle } from 'react-native';

interface IAuraLiftContext {
  toggle: () => void;
  readonly isRunning?: boolean;
}
interface IAuraLiftProvider {
  children: React.ReactNode;
  readonly duration?: number;
  readonly style?: StyleProp<ViewStyle>;
}

export type { IAuraLiftContext, IAuraLiftProvider };
