'use client';

import { useRef } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { inverse } from '../shared/turned';
import { About } from './about';
import { End } from './end';
import { projectOf, sideOf } from './find';
import { Header, type PageProps, page } from './header';
import { Home } from './home';
import { ProjectPage } from './project-page';
import { SidePage } from './side-page';
import { artOf } from './style';
import { useRooms } from './use-rooms';

export function View({ path: asked, content, base, link }: PageProps & { path: string }) {
  const box = useRef<HTMLDivElement>(null);
  const { path, by, opening, catching, following } = useRooms({ asked, base, content, box });
  const item = projectOf(path, content);
  const side = sideOf(path, content);
  const shared = { content, base, link };
  const here = side?.id ?? item?.side;
  const second = content.sides[1].id === here;
  const home = path === '/';
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: pressing Enter on a link is also a click
    // biome-ignore lint/a11y/noStaticElementInteractions: it only follows links inside it
    <div ref={box} style={artOf(content.look)} onClickCapture={catching} onClick={following}>
      <Frame
        slot="dual-skill"
        words={content.words}
        className={`${inverse} bg-background [--glaze:var(--primary)] [--on-glaze:var(--primary-foreground)]`}
        header={
          home ? null : (
            <Header key={path} {...shared} path={path} dark={second} glides={by !== 'load'} />
          )
        }
        footer={<End {...shared} side={content.sides[second || home ? 0 : 1]} dark={!second} />}
      >
        {item ? (
          <ProjectPage key={item.slug} {...shared} item={item} />
        ) : side ? (
          <SidePage key={side.id} {...shared} side={side} landed={by === 'open'} />
        ) : home ? (
          <Home {...shared} opening={opening} />
        ) : path === '/about' ? (
          <About content={content} />
        ) : (
          <Missing
            words={content.words}
            base={base}
            link={link}
            className={`${page} py-28 lg:py-40`}
          />
        )}
      </Frame>
    </div>
  );
}
