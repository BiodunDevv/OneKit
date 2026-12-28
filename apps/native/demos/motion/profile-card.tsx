import { Image, StyleSheet, View } from 'react-native';
import { DARK_PALETTE, ProfileCard } from '../../../../registry/native/components/profile-card';
import { Showcase } from './stage';

const AVATAR = {
  uri: '/native/art/3.jpg',
};
const BANNER = {
  uri: '/native/art/4.jpg',
};
function Card({ dark }: { dark?: boolean }) {
  return (
    <ProfileCard palette={dark ? DARK_PALETTE : undefined}>
      <ProfileCard.Cover>
        <Image source={BANNER} style={StyleSheet.absoluteFill} />
      </ProfileCard.Cover>
      <ProfileCard.Avatar source={AVATAR} alt="Alex Kim" />

      <ProfileCard.Body>
        <ProfileCard.Header>
          <ProfileCard.Name>Alex Kim</ProfileCard.Name>
          <ProfileCard.Handle>@alexkim.design</ProfileCard.Handle>
        </ProfileCard.Header>

        <ProfileCard.Bio>
          Product designer crafting simple, thoughtful experiences for the modern web. Design
          systems | UX | Coffee
        </ProfileCard.Bio>

        <ProfileCard.Location icon={true}>San Francisco, CA</ProfileCard.Location>
        <ProfileCard.Action onPress={() => {}}>Check Profile!</ProfileCard.Action>
      </ProfileCard.Body>
    </ProfileCard>
  );
}
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <Card dark />
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
