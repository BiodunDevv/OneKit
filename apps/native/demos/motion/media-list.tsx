import { Dimensions, Image, StyleSheet, View } from 'react-native';
import {
  MediaList,
  MediaListSubTitle,
  MediaListTitle,
} from '../../../../registry/native/components/media-list';
import { Showcase } from './stage';

const WIDTH = Dimensions.get('window').width;
const COVERS = ['Coast', 'Forest', 'Desert', 'Lake', 'Studio', 'City'].map((title, index) => ({
  title,
  image: `/native/art/${index + 1}.jpg`,
}));

export default function MediaListScreen() {
  return (
    <Showcase>
      <View style={styles.container}>
        <MediaList
          data={COVERS}
          chunkSize={3}
          keyExtractor={(item) => item.title}
          renderItem={(item) => (
            <View style={styles.row}>
              <Image source={{ uri: item.image }} style={styles.cover} />
              <View>
                <MediaListTitle>{item.title}</MediaListTitle>
                <MediaListSubTitle>Sample cover</MediaListSubTitle>
              </View>
            </View>
          )}
        />
      </View>
    </Showcase>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  row: { width: WIDTH, flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  cover: { width: 84, height: 84, borderRadius: 16 },
});
