'use client';

import { useReducedMotion } from 'motion/react';
import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import type { Vector3 } from 'three';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';
import { land } from './city-globe.data';

export interface LiveGlobePlace {
  id: string;
  name: string;
  lat: number;
  lon: number;
  zone?: string;
}

export interface LiveGlobeProps {
  places?: LiveGlobePlace[];
  routes?: [from: string, to: string][];
  date?: Date;
  speed?: number;
  locale?: string;
  label?: string;
  hint?: string;
  onPlace?: (place: LiveGlobePlace | null) => void;
  early?: boolean;
  className?: string;
}

const cities: LiveGlobePlace[] = [
  { id: 'lagos', name: 'Lagos', lat: 6.5, lon: 3.4, zone: 'Africa/Lagos' },
  { id: 'london', name: 'London', lat: 51.5, lon: -0.1, zone: 'Europe/London' },
  { id: 'new-york', name: 'New York', lat: 40.7, lon: -74, zone: 'America/New_York' },
  { id: 'sao-paulo', name: 'São Paulo', lat: -23.5, lon: -46.6, zone: 'America/Sao_Paulo' },
  { id: 'dubai', name: 'Dubai', lat: 25.2, lon: 55.3, zone: 'Asia/Dubai' },
  { id: 'tokyo', name: 'Tokyo', lat: 35.7, lon: 139.7, zone: 'Asia/Tokyo' },
  { id: 'sydney', name: 'Sydney', lat: -33.9, lon: 151.2, zone: 'Australia/Sydney' },
];

const flights: [string, string][] = [
  ['lagos', 'london'],
  ['london', 'new-york'],
  ['sao-paulo', 'lagos'],
  ['dubai', 'london'],
  ['dubai', 'tokyo'],
  ['tokyo', 'sydney'],
];

const rad = Math.PI / 180;
const STEPS = 48;
const PULL = 5.5;

const vertex = `
varying vec2 at;
void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`;

const fragment = `
precision highp float;
varying vec2 at;
uniform vec2 size;
uniform mat3 turn;
uniform vec3 sun;
uniform sampler2D land;
uniform vec3 page;
uniform vec3 ink;
uniform vec3 body;
uniform vec3 lamp;
uniform vec3 sky;
uniform float dark;
float hash(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
 h+=dot(h,h.yzx+33.33);
 return fract((h.x+h.y)*h.z);
}
void main(){
 vec2 p=(at*2.-1.)*1.16;
 float r=length(p);
 float px=2.32/size.x;
 vec3 day=normalize(sun);
 if(r>1.){
  vec2 out_=p/r;
  float facing=.35+.65*smoothstep(-.7,.8,dot(vec3(out_,0.),day));
  float air=exp(-(r-1.)*22.)*.42*facing*smoothstep(1.16,1.04,r);
  gl_FragColor=vec4(sky*air,air);
  return;
 }
 vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
 vec3 g=turn*n;
 float lat=degrees(asin(clamp(g.y,-1.,1.)));
 float lon=degrees(atan(g.x,g.z));
 float gap=1.55;
 float row=floor(lat/gap+.5);
 float up=row*gap;
 float around=max(6.,floor(360.*cos(radians(up))/gap));
 float col=floor((lon+180.)/360.*around+.5);
 float across=col/around*360.-180.;
 vec2 away=vec2((lon-across)*cos(radians(up)),lat-up);
 float ground=texture2D(land,vec2((across+180.)/360.,(up+90.)/180.)).r;
 float lit=smoothstep(-.16,.2,dot(n,day));
 float tilt=n.z;
 float wide=.46+.12*lit;
 float soft=gap*px*36./max(.25,tilt)*.6;
 float dot_=(1.-smoothstep(wide-soft,wide+soft,length(away)))*step(.5,ground);
 vec3 sea=mix(body,page,.35);
 vec3 night=mix(sea,vec3(0.),dark>.5?.55:.16);
 vec3 c=mix(night,sea,lit);
 c+=(dark>.5?.05:.0)*lit*tilt;
 float shade=pow(1.-tilt,2.6);
 c=mix(c,sky,shade*(.10+.34*lit));
 vec3 coast=mix(mix(ink,night,.70),mix(ink,sea,.24),lit);
 float town=hash(vec2(row,col));
 float glow=step(.78,town)*(1.-lit);
 coast=mix(coast,lamp,glow*(.65+.35*hash(vec2(col,row))));
 c=mix(c,coast,dot_*smoothstep(.02,.3,tilt));
 float edge=1.-smoothstep(1.-px*1.5,1.,r);
 gl_FragColor=vec4(c*edge,edge);
}`;

function sunAt(date: Date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = (date.getTime() - start) / 86_400_000;
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60;
  return { lat: -23.44 * Math.cos(((day + 10) / 365.25) * 2 * Math.PI), lon: (12 - hours) * 15 };
}

const ball = (lat: number, lon: number): [number, number, number] => [
  Math.cos(lat * rad) * Math.sin(lon * rad),
  Math.sin(lat * rad),
  Math.cos(lat * rad) * Math.cos(lon * rad),
];

function map() {
  const paper = document.createElement('canvas');
  paper.width = 1024;
  paper.height = 512;
  const pen = paper.getContext('2d');
  if (!pen) return paper;
  pen.fillStyle = 'black';
  pen.fillRect(0, 0, 1024, 512);
  pen.fillStyle = 'white';
  for (const line of land) {
    const values = line.split(' ').map(Number);
    pen.beginPath();
    for (let at = 0; at < values.length; at += 2) {
      const x = (((values[at] ?? 0) + 180) / 360) * 1024;
      const y = ((90 - (values[at + 1] ?? 0)) / 180) * 512;
      if (at) pen.lineTo(x, y);
      else pen.moveTo(x, y);
    }
    pen.fill();
  }
  return paper;
}

const clock = (place: LiveGlobePlace, date: Date, locale: string) =>
  place.zone
    ? new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: place.zone,
      }).format(date)
    : '';

export function LiveGlobe({
  places = cities,
  routes = flights,
  date,
  speed = 1,
  locale = 'en-GB',
  label = 'A globe showing where it is day and night now',
  hint = 'Pick a city to bring it round, or drag the globe.',
  onPlace,
  early,
  className,
}: LiveGlobeProps) {
  const still = useReducedMotion() ?? false;
  const canvas = useRef<HTMLCanvasElement>(null);
  const lines = useRef<HTMLCanvasElement>(null);
  const tags = useRef(new Map<string, HTMLButtonElement>());
  const [picked, setPicked] = useState<string | null>(null);
  const [now, setNow] = useState<Date | null>(date ?? null);
  const at = date ?? now;
  const view = useRef({
    lon: 20,
    lat: 14,
    push: 0,
    lift: 0,
    goal: null as null | { lat: number; lon: number },
    drag: null as null | { x: number; y: number; id: number; time: number },
    hover: false,
  });
  const live = useRef({ places, routes, picked, speed, date: at });
  live.current = { places, routes, picked, speed, date: at };

  useEffect(() => {
    if (date) return;
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 20_000);
    return () => clearInterval(timer);
  }, [date]);

  const build: StageBuild = ({ kit, colour, still: calm }) => {
    const scene = new kit.Scene();
    const texture = new kit.CanvasTexture(map());
    texture.wrapS = kit.RepeatWrapping;
    const uniforms = {
      size: { value: new kit.Vector2(1, 1) },
      turn: { value: new kit.Matrix3() },
      sun: { value: new kit.Vector3(1, 0, 0) },
      land: { value: texture },
      page: { value: new kit.Color() },
      ink: { value: new kit.Color() },
      body: { value: new kit.Color() },
      lamp: { value: new kit.Color() },
      sky: { value: new kit.Color() },
      dark: { value: 0 },
    };
    const mesh = new kit.Mesh(
      new kit.PlaneGeometry(2, 2),
      new kit.ShaderMaterial({
        uniforms,
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        premultipliedAlpha: true,
        depthTest: false,
      }),
    );
    mesh.frustumCulled = false;
    scene.add(mesh);
    let route = '';
    const paint = () => {
      const set = (target: { copy: (c: ReturnType<typeof colour>) => unknown }, name: string) =>
        target.copy(colour(name).convertLinearToSRGB());
      set(uniforms.page.value, '--background');
      set(uniforms.ink.value, '--foreground');
      set(uniforms.body.value, '--card');
      set(uniforms.lamp.value, '--ember-to');
      set(uniforms.sky.value, '--info');
      const { r, g, b } = uniforms.page.value;
      uniforms.dark.value = r * 0.3 + g * 0.6 + b * 0.1 < 0.5 ? 1 : 0;
      route = `#${colour('--ember-via').getHexString(kit.SRGBColorSpace)}`;
    };
    paint();
    const euler = new kit.Euler();
    const spin = new kit.Matrix4();
    const back = new kit.Matrix4();
    const point = new kit.Vector3();
    const from = new kit.Vector3();
    const to = new kit.Vector3();
    const project = (vector: Vector3) => vector.applyMatrix4(spin);
    let side = 1;

    const labels = () => {
      const scale = side / 2 / 1.16;
      for (const place of live.current.places) {
        const tag = tags.current.get(place.id);
        if (!tag) continue;
        project(point.set(...ball(place.lat, place.lon)));
        const chosen = live.current.picked === place.id;
        const near = Math.max(0, Math.min(1, (point.z - 0.12) * 5));
        tag.style.transform = `translate3d(${side / 2 + point.x * scale}px, ${side / 2 - point.y * scale}px, 0)`;
        tag.style.opacity = chosen ? '1' : `${near}`;
        tag.style.pointerEvents = near > 0.5 ? 'auto' : 'none';
        tag.style.zIndex = chosen ? '2' : near > 0.5 ? '1' : '0';
      }
    };

    let paths: { start: string; end: string; dots: Vector3[] }[] = [];
    let drawnFor: unknown[] = [];
    const plan = () => {
      const { places: spots, routes: links } = live.current;
      if (drawnFor[0] === spots && drawnFor[1] === links) return;
      drawnFor = [spots, links];
      const found = new Map(spots.map((place) => [place.id, place]));
      paths = links.flatMap(([start, end]) => {
        const a = found.get(start);
        const b = found.get(end);
        if (!a || !b) return [];
        from.set(...ball(a.lat, a.lon));
        to.set(...ball(b.lat, b.lon));
        const angle = Math.max(0.01, from.angleTo(to));
        const tall = Math.min(0.14, 0.03 + angle * 0.08);
        const dots = Array.from({ length: STEPS + 1 }, (_, step) => {
          const t = step / STEPS;
          const one = Math.sin((1 - t) * angle) / Math.sin(angle);
          const two = Math.sin(t * angle) / Math.sin(angle);
          return new kit.Vector3(
            from.x * one + to.x * two,
            from.y * one + to.y * two,
            from.z * one + to.z * two,
          ).multiplyScalar(1 + Math.sin(t * Math.PI) * tall);
        });
        return [{ start, end, dots }];
      });
    };
    const seen = Array.from({ length: STEPS + 1 }, () => new kit.Vector3());
    const edge = new kit.Vector3();
    const behind = (spot: Vector3) => spot.z < 0 && spot.x * spot.x + spot.y * spot.y < 1;
    const cross = (shown: Vector3, gone: Vector3) => {
      let low = 0;
      let high = 1;
      for (let turn = 0; turn < 6; turn += 1) {
        const middle = (low + high) / 2;
        if (behind(edge.lerpVectors(shown, gone, middle))) high = middle;
        else low = middle;
      }
      return edge.lerpVectors(shown, gone, low);
    };

    const arcs = (elapsed: number) => {
      const pen = lines.current?.getContext('2d');
      if (!pen || !lines.current) return;
      plan();
      const ratio = lines.current.width / side;
      const scale = side / 2 / 1.16;
      pen.setTransform(ratio * scale, 0, 0, -ratio * scale, (ratio * side) / 2, (ratio * side) / 2);
      pen.clearRect(-1.16, -1.16, 2.32, 2.32);
      pen.strokeStyle = route;
      pen.lineCap = 'butt';
      pen.lineJoin = 'round';
      paths.forEach(({ start, end, dots }, index) => {
        const linked = live.current.picked === start || live.current.picked === end;
        const head = calm ? 2 : ((elapsed * 0.26 + index * 0.37) % 1.9) * 1.25;
        dots.forEach((dot, step) => {
          seen[step]?.copy(dot).applyMatrix4(spin);
        });
        pen.globalAlpha = linked ? 0.6 : 0.26;
        pen.lineWidth = 1.2 / scale;
        pen.beginPath();
        let down = false;
        for (let step = 0; step <= STEPS; step += 1) {
          const spot = seen[step] as Vector3;
          const last = seen[step - 1];
          if (behind(spot)) {
            if (down && last) {
              const { x, y } = cross(last, spot);
              pen.lineTo(x, y);
            }
            down = false;
            continue;
          }
          if (!down) {
            const { x, y } = last ? cross(spot, last) : spot;
            pen.moveTo(x, y);
          }
          if (down || last) pen.lineTo(spot.x, spot.y);
          down = true;
        }
        pen.stroke();
        const first = Math.max(0, head - 0.42);
        const ending = Math.min(1, head);
        for (let piece = 0; piece < 24 && first < ending; piece += 1) {
          const place = (part: number, target: Vector3) => {
            const whole = part * STEPS;
            const step = Math.min(STEPS - 1, Math.floor(whole));
            return target.lerpVectors(
              seen[step] as Vector3,
              seen[step + 1] as Vector3,
              whole - step,
            );
          };
          const length = (ending - first) / 24;
          place(first + piece * length, from);
          place(first + (piece + 1) * length, to);
          if (behind(from) || behind(to)) continue;
          const bright = (1 - (head - first - (piece + 1) * length) / 0.42) ** 2;
          pen.globalAlpha = Math.min(1, bright);
          pen.lineWidth = (1.2 + bright * 1.6) / scale;
          pen.beginPath();
          pen.moveTo(from.x, from.y);
          pen.lineTo(to.x, to.y);
          pen.stroke();
        }
      });
      pen.globalAlpha = 1;
    };

    return {
      scene,
      camera: new kit.Camera(),
      paint,
      resize(width) {
        side = width;
        uniforms.size.value.set(width, width);
        const ratio = Math.min(2, window.devicePixelRatio || 1);
        if (lines.current) {
          lines.current.width = Math.round(width * ratio);
          lines.current.height = Math.round(width * ratio);
        }
      },
      frame(delta, elapsed) {
        const look = view.current;
        if (look.goal && calm) {
          look.lon = look.goal.lon;
          look.lat = look.goal.lat;
          look.goal = null;
        } else if (look.goal) {
          const fade = Math.exp(-delta * PULL);
          const across = ((((look.lon - look.goal.lon) % 360) + 540) % 360) - 180;
          const above = look.lat - look.goal.lat;
          const acrossRate = look.push + across * PULL;
          const aboveRate = look.lift + above * PULL;
          look.lon += (across + acrossRate * delta) * fade - across;
          look.lat += (above + aboveRate * delta) * fade - above;
          look.push = (look.push - acrossRate * PULL * delta) * fade;
          look.lift = (look.lift - aboveRate * PULL * delta) * fade;
          if (Math.abs(across) + Math.abs(above) < 0.02 && Math.abs(look.push) < 0.1)
            look.goal = null;
        } else if (!look.drag) {
          const cruise = calm || live.current.picked || look.hover ? 0 : -5 * live.current.speed;
          look.push += (cruise - look.push) * (1 - Math.exp(-delta * 2.4));
          look.lift *= Math.exp(-delta * 4);
          look.lon += look.push * delta;
          look.lat = Math.max(-60, Math.min(60, look.lat + look.lift * delta));
        }
        euler.set(look.lat * rad, -look.lon * rad, 0, 'XYZ');
        spin.makeRotationFromEuler(euler);
        uniforms.turn.value.setFromMatrix4(back.copy(spin).invert());
        const sun = sunAt(live.current.date ?? new Date());
        project(uniforms.sun.value.set(...ball(sun.lat, sun.lon)));
        labels();
        arcs(elapsed);
        return !calm || Boolean(look.goal) || Boolean(look.drag);
      },
      dispose() {
        texture.dispose();
      },
    };
  };
  const { state, wake } = useThreeStage(canvas, build, { still, version: `${still}`, early });
  // biome-ignore lint/correctness/useExhaustiveDependencies: Each of these needs a new drawing.
  useEffect(wake, [wake, picked, at, places, routes]);

  const pick = (place: LiveGlobePlace, toggle = true) => {
    const next = toggle && picked === place.id ? null : place;
    setPicked(next?.id ?? null);
    onPlace?.(next);
    if (next) view.current.goal = { lat: Math.max(-40, Math.min(50, next.lat)), lon: next.lon };
    wake();
  };

  const move = (event: PointerEvent<HTMLElement>) => {
    const hold = view.current.drag;
    if (!hold || hold.id !== event.pointerId) return;
    const across = (event.clientX - hold.x) * 0.32;
    const gap = Math.max(8, event.timeStamp - hold.time);
    view.current.lon -= across;
    view.current.lat = Math.max(
      -60,
      Math.min(60, view.current.lat + (event.clientY - hold.y) * 0.25),
    );
    const rate = Math.max(-240, Math.min(240, (-across / gap) * 1000));
    view.current.push += (rate - view.current.push) * 0.5;
    view.current.drag = { x: event.clientX, y: event.clientY, id: hold.id, time: event.timeStamp };
    wake();
  };
  const up = (event: PointerEvent<HTMLElement>) => {
    const hold = view.current.drag;
    if (hold && event.timeStamp - hold.time > 80) {
      view.current.push = 0;
      view.current.lift = 0;
    }
    view.current.drag = null;
    wake();
  };
  const keys = (event: KeyboardEvent) => {
    const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[
      event.key
    ];
    if (!step) return;
    event.preventDefault();
    const { lat, lon, goal } = view.current;
    view.current.goal = {
      lon: (goal?.lon ?? lon) + (step[0] ?? 0),
      lat: Math.max(-60, Math.min(60, (goal?.lat ?? lat) + (step[1] ?? 0))),
    };
    wake();
  };

  const chosen = places.find((place) => place.id === picked);
  return (
    <section
      data-slot="live-globe"
      aria-label={label}
      className={cn('flex w-full flex-col items-center gap-3 text-foreground', className)}
    >
      <div className="relative aspect-square w-full max-w-[34rem]">
        {/* biome-ignore lint/a11y/noStaticElementInteractions: The arrow keys turn the globe from any city. */}
        <div
          onPointerDown={(event) => {
            if (event.button !== 0 || (event.target as Element).closest('button')) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            view.current.goal = null;
            view.current.push = 0;
            view.current.lift = 0;
            view.current.drag = {
              x: event.clientX,
              y: event.clientY,
              id: event.pointerId,
              time: event.timeStamp,
            };
          }}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onPointerEnter={() => {
            view.current.hover = true;
          }}
          onPointerLeave={() => {
            view.current.hover = false;
          }}
          onKeyDown={keys}
          className="absolute inset-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        >
          <canvas ref={canvas} className="absolute inset-0 size-full" />
          <canvas ref={lines} className="pointer-events-none absolute inset-0 size-full" />
          <ul
            className={cn(
              state === 'failed' &&
                'grid size-full list-none place-content-center gap-2 [&_button]:static! [&_button]:opacity-100!',
            )}
          >
            {places.map((place) => {
              const on = picked === place.id;
              return (
                <li key={place.id}>
                  <button
                    ref={(element) => {
                      if (element) tags.current.set(place.id, element);
                      else tags.current.delete(place.id);
                    }}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(place)}
                    onFocus={(event) => {
                      if (!event.currentTarget.matches(':focus-visible')) return;
                      view.current.goal = {
                        lat: Math.max(-40, Math.min(50, place.lat)),
                        lon: place.lon,
                      };
                      wake();
                    }}
                    className="group absolute top-0 left-0 opacity-0 outline-none will-change-transform"
                  >
                    <span
                      aria-hidden="true"
                      className="-translate-1/2 absolute size-2.5 rounded-full border-2 border-card bg-ember-via shadow-sm transition-transform group-hover:scale-125 group-aria-pressed:scale-150"
                    />
                    <span className="-translate-x-1/2 absolute bottom-2 flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-card px-2.5 py-1 font-medium text-card-foreground text-xs shadow-sm transition-colors group-focus-visible:outline-2 group-focus-visible:outline-ring group-aria-pressed:border-transparent group-aria-pressed:bg-primary group-aria-pressed:text-primary-foreground">
                      {place.name}
                      {on && at && place.zone ? (
                        <span className="tabular-nums">{clock(place, at, locale)}</span>
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p role="status" className="min-h-5 text-center text-muted-foreground text-sm">
        {chosen && at && chosen.zone
          ? `${chosen.name}, ${clock(chosen, at, locale)} now.`
          : (chosen?.name ?? hint)}
      </p>
    </section>
  );
}
