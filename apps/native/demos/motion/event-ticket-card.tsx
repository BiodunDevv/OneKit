import { StyleSheet, View } from 'react-native';
import { EventTicketCard } from '../../../../registry/native/components/event-ticket-card';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const PAPER_PALETTE = {
  surface: palette.hexfafaf9,
  ink: palette.hex18181b,
  muted: palette.hexa1a1aa,
  perforation: palette.hexd4d4d8,
  bars: palette.hex18181b,
};
export default function App() {
  return (
    <Showcase>
      <View style={styles.container}>
        <EventTicketCard width={330} palette={PAPER_PALETTE} radius={22}>
          <EventTicketCard.Main style={styles.main}>
            <EventTicketCard.Eyebrow>Admit one</EventTicketCard.Eyebrow>
            <EventTicketCard.Title numberOfLines={2}>OneKit Conf 2026</EventTicketCard.Title>
            <EventTicketCard.Holder>Ada Marlowe</EventTicketCard.Holder>

            <EventTicketCard.Details>
              <EventTicketCard.Detail label="Date" value="Mar 14" />
              <EventTicketCard.Detail label="Seat" value="A12" />
              <EventTicketCard.Detail label="Gate" value="03" />
            </EventTicketCard.Details>
          </EventTicketCard.Main>

          <EventTicketCard.Stub style={styles.stub}>
            <EventTicketCard.Barcode code="RCTX-0426" />
            <EventTicketCard.Code>RCTX-0426</EventTicketCard.Code>
          </EventTicketCard.Stub>
        </EventTicketCard>
      </View>
    </Showcase>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.hex0a0a0a,
    alignItems: 'center',
    justifyContent: 'center',
  },
  main: {
    paddingVertical: 24,
  },
  stub: {
    marginVertical: 16,
  },
});
