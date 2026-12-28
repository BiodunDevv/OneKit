import { ScrollView, StyleSheet } from 'react-native';
import { BookPage, PAPER_PALETTE } from '../../../../registry/native/components/book-page';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const SLATE_PALETTE = {
  cover: palette.hex243b53,
  coverText: palette.hexf8fafc,
  rule: palette.rgba_255_255_255_0d24,
};
const CLAY_PALETTE = {
  cover: palette.hex7c2d12,
  coverText: palette.hexfff7ed,
  rule: palette.rgba_255_255_255_0d24,
};
export default function App() {
  return (
    <Showcase>
      <ScrollView contentContainerStyle={styles.container}>
        <BookPage width={252} openAngle={26} palette={PAPER_PALETTE}>
          <BookPage.Pages />
          <BookPage.Cover>
            <BookPage.Author>OneKit Press</BookPage.Author>
            <BookPage.Footer>
              <BookPage.Title numberOfLines={2}>The OneKit Handbook</BookPage.Title>
              <BookPage.Note>Second edition · 2026</BookPage.Note>
            </BookPage.Footer>
          </BookPage.Cover>
        </BookPage>
      </ScrollView>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: palette.hex0a0a0a,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 48,
    paddingVertical: 48,
  },
  shelf: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 28,
  },
  smallCover: {
    padding: 12,
  },
  smallAuthor: {
    fontSize: 9,
    letterSpacing: 1.5,
  },
  smallFooter: {
    gap: 8,
  },
  smallTitle: {
    fontSize: 16,
  },
  smallNote: {
    fontSize: 9,
    letterSpacing: 1.5,
  },
  caption: {
    fontSize: 11,
    letterSpacing: 3,
    textTransform: 'uppercase',
    color: palette.hex52525b,
  },
});
