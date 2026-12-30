import type React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import type { MediaListWrapperProps } from '../MediaList.types';

const WIDTH = Dimensions.get('window').width;
export const MediaListWrapper: React.FC<MediaListWrapperProps> = ({
  children,
  style,
}: MediaListWrapperProps): React.ReactNode & React.JSX.Element => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.contentContainer}>{children}</View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    padding: 10,
    width: WIDTH - 200,
  },
  contentContainer: {},
});
