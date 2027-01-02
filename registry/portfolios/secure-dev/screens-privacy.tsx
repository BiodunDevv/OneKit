import { Baby, CalendarX, Eye, HandHeart, ShieldCheck, Trash2, UserRound } from 'lucide-react';
import {
  App,
  Big,
  Box,
  Card,
  Cols,
  Desk,
  Fields,
  Rows,
  Steps,
  Table,
  Tip,
  Words,
} from '../shared/screens';
import type { SecureDevProject } from './types';

type Shown = NonNullable<SecureDevProject['shown']>;

export const shown: Record<'form' | 'forget' | 'nursery', Shown> = {
  form: {
    title: 'Thirty-one questions became six',
    text: 'The office can still do its work. It now has to say why before it may ask for anything new.',
    web: (
      <Desk
        name="Umoya"
        label="A form on a computer: six questions stay and the others have been removed, each with a reason"
        nav={['The form', 'Why we ask', 'Removed', 'Ask for more']}
        small="Joining the gym"
        title="Six questions, six reasons"
        action="Ask for something new"
      >
        <Cols sizes="1.5fr 1fr">
          <Box title="What stays">
            <Table
              head={['Question', 'Why', 'Kept for']}
              rows={[
                ['Name', 'To say hello', 'While you are here'],
                ['Phone', 'If a class is off', 'While you are here'],
                ['Birth year', 'The price is lower', 'A day'],
                ['A friend to call', 'If you fall', 'While you are here'],
              ]}
            />
          </Box>
          <Box title="What went">
            <Rows
              icon={Trash2}
              items={[
                ['Your employer', 'Nobody knew why'],
                ['Married or not', 'A very old form'],
                ['A copy of your ID', 'One look is enough'],
              ]}
            />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App title="Join us" small="About one minute" action="That is all">
        <Fields
          items={[
            ['Name', 'Thandi'],
            ['Phone', '082 555 0114'],
            ['A friend to call', 'Lwazi'],
          ]}
        />
        <Tip icon={Eye}>Press any question to see why we ask.</Tip>
      </App>
    ),
  },
  forget: {
    title: 'A button that forgets you',
    text: 'The customer presses once. Behind it, eleven systems have to answer before it says done.',
    web: (
      <Desk
        name="Kasi Basket"
        label="A page that follows one request to be forgotten through a shop’s systems"
        address="kasibasket.example/forget"
        nav={['Open', 'Done', 'Could not', 'Rules']}
        small="Asked on Monday, 09:12"
        title="Nine of eleven have forgotten"
        action="Ask the last two again"
      >
        <Cols sizes="1.3fr 1fr">
          <Box title="Who has answered">
            <Steps
              done={3}
              items={[
                ['The shop', 'Gone', '09:12'],
                ['Deliveries', 'Gone', '09:13'],
                ['Letters and offers', 'Gone', '09:20'],
                ['The old backup', 'Sunday night'],
                ['A partner', 'Called them'],
              ]}
            />
          </Box>
          <Box title="What must stay">
            <Rows
              icon={CalendarX}
              items={[
                ['Three invoices', 'The law says five years'],
                ['Nothing else', 'We checked'],
              ]}
            />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App
        title="Forget me"
        small="Kasi Basket"
        action="Yes, forget me"
        second="Only stop the offers"
      >
        <Words text={['We will remove *everything but three invoices*. It takes until Sunday.']} />
        <Card icon={UserRound} title="You can come back" text="We will just not know you" />
      </App>
    ),
  },
  nursery: {
    title: 'The photos that go home',
    text: 'Each family sees its own child. The others in the picture are soft, unless their family said yes.',
    web: (
      <Desk
        name="Little Mango"
        label="A nursery photo page on a computer: who is in today’s photos and which families said yes"
        nav={['Today', 'Families', 'Who said yes', 'Gone on Friday']}
        small="Wednesday, painting"
        title="Four photos to send"
        action="Send them home"
      >
        <Cols sizes="1.4fr 1fr">
          <Box title="Who is in them">
            <Table
              on={1}
              head={['Child', 'Own family', 'Other families']}
              rows={[
                ['Ayanda', 'Sees it', 'Yes'],
                ['Musa', 'Sees it', 'Made soft'],
                ['Zoe', 'Sees it', 'Yes'],
                ['Kai', 'No photos', 'Made soft'],
              ]}
            />
          </Box>
          <Box strong title="Gone on Friday">
            <Big value="31" text="photos from last month" />
          </Box>
        </Cols>
      </Desk>
    ),
    app: (
      <App title="Ayanda was blue today" small="Little Mango" action="Keep this one">
        <Card strong icon={Baby} small="One photo" title="Painting, and some of the wall" />
        <Rows
          icon={HandHeart}
          items={[
            ['Only you can see it', ''],
            ['Gone in 30 days', 'Unless you keep it'],
          ]}
        />
        <Tip icon={ShieldCheck}>No names, no faces of others.</Tip>
      </App>
    ),
  },
};
