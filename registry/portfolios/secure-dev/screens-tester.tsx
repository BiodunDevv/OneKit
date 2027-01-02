import { Ban, Clock, Library, Lock, ShieldCheck, TrainFront, TriangleAlert } from 'lucide-react';
import { App, Box, Card, Cols, Desk, Fields, Rows, Steps, Table, Tip } from '../shared/screens';
import type { SecureDevProject } from './types';

type Shown = NonNullable<SecureDevProject['shown']>;

export const shown: Record<'tram' | 'library' | 'post', Shown> = {
  tram: {
    title: 'The ticket that works once',
    text: 'The office sees when one ticket turns up twice. The inspector sees a yes or a no, and never a name.',
    web: (
      <Desk
        name="Linea"
        label="A tram ticket office on a computer: one ticket was shown on two trams at once"
        nav={['Today', 'Tickets', 'Inspectors', 'Past weeks']}
        small="Tuesday, 08:12"
        title="One ticket, two trams"
        action="Stop this ticket"
      >
        <Cols sizes="1.5fr 1fr">
          <Box title="Ticket 7714">
            <Table
              on={1}
              head={['Tram', 'Stop', 'Time']}
              rows={[
                ['2', 'Old Harbour', '08:02'],
                ['6', 'University', '08:04'],
                ['2', 'Market', '08:09'],
              ]}
            />
          </Box>
          <Box title="What to do">
            <Rows
              icon={TrainFront}
              items={[
                ['Let people ride', 'It may be a mistake'],
                ['Send a new ticket', 'To the one who paid'],
                ['Then stop 7714', 'After ten minutes'],
              ]}
            />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App title="Good for now" small="Inspector, tram 2" action="Check the next one">
        <Card strong icon={ShieldCheck} small="Until 09:30" title="Day ticket" />
        <Tip icon={Clock}>The picture moves. A screenshot does not.</Tip>
      </App>
    ),
  },
  library: {
    title: 'Two libraries, one wall between them',
    text: 'Readers keep their free computers. The card system has moved to the other side.',
    web: (
      <Desk
        name="Civica"
        label="A library network page: reading room computers cannot reach the card system"
        address="civica.example/rooms"
        nav={['Rooms', 'Cards', 'Tonight', 'Checks']}
        small="Checked at 20:00, after closing"
        title="The wall holds"
        action="Try it again"
      >
        <Cols sizes="1.5fr 1fr">
          <Box title="Tried from the reading room">
            <Table
              on={0}
              head={['Place', 'Before', 'Now']}
              rows={[
                ['Card system', 'Open', 'No answer'],
                ['Fines', 'Open', 'No answer'],
                ['Printer', 'Open', 'Open'],
                ['Internet', 'Open', 'Open'],
              ]}
            />
          </Box>
          <Box title="Each night">
            <Steps
              done={3}
              items={[
                ['Everyone is signed out', '', '20:00'],
                ['Computers start fresh', '', '20:10'],
                ['The wall is tried', '', '20:20'],
                ['Lights off', 'By hand'],
              ]}
            />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App title="Your books" small="Reader 3051" action="Keep them longer">
        <Rows
          icon={Library}
          items={[
            ['A history of locks', 'Two more weeks'],
            ['Knots', 'Friday'],
          ]}
        />
        <Tip icon={Lock}>Only you can see this list.</Tip>
      </App>
    ),
  },
  post: {
    title: 'The button beside the message',
    text: 'Staff press it when something feels wrong. The desk sees it at once, and always says thank you.',
    web: (
      <Desk
        name="Porto Vecchio"
        label="A page for strange messages at a shipping office: three reported today, one is real"
        nav={['Strange today', 'Thank you', 'Stopped']}
        small="Three people pressed it today"
        title="Is this from us?"
        action="Warn everyone"
      >
        <Cols sizes="1.5fr 1fr">
          <Box title="Pressed today">
            <Table
              on={0}
              head={['What', 'Who noticed', 'So']}
              rows={[
                ['“New bank details”', 'Silvana', 'Not us'],
                ['“Parcel waiting”', 'Dino', 'Not us'],
                ['“Party on Friday”', 'Marta', 'It is us'],
              ]}
            />
          </Box>
          <Box title="Before money moves">
            <Fields
              items={[
                ['Call', 'A number we had before'],
                ['Ask', 'A second person'],
                ['Hurry', 'Is a reason to wait'],
              ]}
            />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App title="Thank you, Silvana" small="09:41" action="Back to work">
        <Card strong icon={Ban} small="Not from us" title="Nobody paid anything" />
        <Tip icon={TriangleAlert}>You were first. It took you forty seconds.</Tip>
      </App>
    ),
  },
};
