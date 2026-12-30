import type React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import type { MediaListTitleProps } from '../MediaList.types';

const WIDTH = Dimensions.get('window').width;
export const MediaListSubTitle: React.FC<MediaListTitleProps> = ({
  children,
  style = {},
}: MediaListTitleProps): React.ReactNode & React.JSX.Element => {
  return (
    <View style={styles.container}>
      <Text className="text-muted" style={[{ fontSize: 10.8, textAlign: 'center' }, style]}>
        {children}
      </Text>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  contentContainer: {},
});
