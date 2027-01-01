import { Camera, CloudRain, Heart, Images, MessageSquare, SunMedium, Users } from 'lucide-react';
import type { Detail } from '../shared/detail';
import {
  App,
  type AppProps,
  Box,
  Card,
  Chips,
  Cols,
  Desk,
  Rows,
  Shot,
  Shots,
  Steps,
  Talk,
  Tip,
} from '../shared/screens';
import type { Roll } from './types';

const tabs: AppProps['tabs'] = [
  [Images, 'Pictures'],
  [Heart, 'Kept'],
  [MessageSquare, 'Notes'],
];

export function galleryOf(roll: Roll): Detail {
  const { gallery, name, who, frames } = roll;
  const shots = frames.map((frame) => frame.photo.src);
  const kept = frames[roll.kept] ?? frames[0];
  const keptShot = kept?.photo.src ?? '';
  const [second, third] = roll.prints.map((index) => frames[index]);
  return {
    opening: gallery.opening,
    facts: gallery.facts,
    desk: {
      title: gallery.desk.title,
      text: gallery.desk.text,
      notes: gallery.desk.notes,
      view: (
        <Desk
          top
          name="Lowlight"
          label={`The gallery for ${name} on a computer: nine pictures, and the one that was kept`}
          nav={['Pictures', 'Kept', 'Notes', 'Files']}
          small={who}
          title={name}
          action="Send my choice"
        >
          <Cols sizes="1.75fr 1fr">
            <Shots columns={3} on={roll.kept} items={shots.slice(0, 9)} />
            <div className="flex min-h-0 flex-col gap-5">
              <Shot src={keptShot} tall />
              <Box title={`Frame ${roll.kept + 1}`}>
                <span className="text-[19px]">{kept?.note}</span>
                <Rows
                  items={gallery.votes.map(([person, text]): [string, string] => [person, text])}
                />
              </Box>
            </div>
          </Cols>
        </Desk>
      ),
    },
    phones: {
      title: gallery.phones.title,
      text: gallery.phones.text,
      views: [
        <App key="all" title={name} small={who} tabs={tabs}>
          <Chips items={['All', 'Kept', 'Maybe']} />
          <Shots items={shots.slice(0, 6)} on={roll.kept < 6 ? roll.kept : undefined} />
        </App>,
        <App
          key="kept"
          photo={keptShot}
          title={`Frame ${roll.kept + 1}`}
          small="The one we would keep"
          action="Keep it"
          second="Not this one"
        >
          <span>{kept?.note}</span>
        </App>,
        <App key="talk" title="Notes" small={`About frame ${roll.kept + 1}`} tabs={tabs} on={2}>
          <Shot src={keptShot} />
          <Talk items={gallery.talk} />
        </App>,
        <App
          key="plan"
          title={gallery.plan.title}
          small={gallery.plan.small}
          action="Show me the place"
        >
          <Card
            strong
            icon={gallery.plan.wet ? CloudRain : SunMedium}
            small="Light"
            title={gallery.plan.light}
          />
          <Steps done={gallery.plan.done} items={gallery.plan.steps} />
        </App>,
        <App key="crew" title="Who is coming" small={gallery.plan.small} action="I am ready">
          <Rows icon={Users} items={gallery.crew} />
          <Tip icon={Camera}>{gallery.ask}</Tip>
        </App>,
        <App
          key="second"
          photo={second?.photo.src}
          title="The second print"
          small={`From ${name}`}
          action="Save the large file"
        >
          <span>{second?.note}</span>
        </App>,
        <App
          key="files"
          title="Your files"
          small="They stay here for five years"
          tabs={tabs}
          on={1}
        >
          <Shots columns={2} items={[keptShot, third?.photo.src ?? shots[1] ?? '']} />
          <Rows
            done={2}
            items={[
              ['For print', 'Large, with a white edge'],
              ['For the web', 'Small and quick'],
            ]}
          />
        </App>,
      ],
    },
  };
}
