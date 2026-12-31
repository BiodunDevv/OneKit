'use client';

import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { type ComponentPropsWithRef, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import type { Color, Mesh, MeshStandardMaterial, ShaderMaterial, Texture, Vector3 } from 'three';
import { useMessages } from '@/registry/lib/messages';
import { type StageBuild, type StageView, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';

export type PathVector = [number, number, number];

export interface PathPoint {
  anchor: PathVector;
  incoming: PathVector;
  outgoing: PathVector;
}

export interface PathCarouselPicture {
  src: string;
  alt: string;
}

export type PathCarouselCamera = { position: PathVector; target?: PathVector; fov?: number };

export interface PathCarouselProps extends ComponentPropsWithRef<'div'> {
  pictures?: PathCarouselPicture[];
  path?: PathPoint[];
  loop?: boolean;
  count?: number;
  speed?: number;
  autoplay?: boolean;
  cardSize?: number;
  rotation?: number;
  depth?: number;
  roundness?: number;
  alignToPath?: boolean;
  drag?: boolean;
  wheel?: boolean;
  intro?: boolean;
  hover?: { lift: number; duration: number; speed: number } | false;
  glass?: { blur: number; edge: number; fade: number; sheen: number } | false;
  camera?: PathCarouselCamera;
  narrow?: { path: PathPoint[]; camera: PathCarouselCamera } | false;
  parallax?: number;
  edge?: string;
  rim?: number;
  recolour?: { from: string; to: string }[];
  tints?: { colours: string[]; amount: number };
  onPoint?: (picture: PathCarouselPicture | null) => void;
  onPick?: (picture: PathCarouselPicture) => void;
  labels?: Partial<typeof pathCarouselMessages>;
}

export const pathCarouselMessages = {
  region: 'Picture carousel. Use the left and right arrows to move it.',
  pause: 'Pause the carousel',
  play: 'Play the carousel',
};

const defaultCamera: PathCarouselCamera = { position: [0, 3, 16], target: [0, 0, 0], fov: 44 };

/** The same wave drawn in and seen from closer, so cards stay large in a tall, narrow box. */
const defaultNarrow: { path: PathPoint[]; camera: PathCarouselCamera } = {
  path: [
    { anchor: [-12, 3.4, -3], incoming: [-12, 3.4, -3], outgoing: [-9, 3.4, -2] },
    { anchor: [-5, 3.4, -0.4], incoming: [-6.6, 3.2, -0.8], outgoing: [-3.4, 3.6, 0] },
    { anchor: [-2.4, 2.35, 4.2], incoming: [-3.2, 3.1, 1.2], outgoing: [-1.6, 1.65, 7.4] },
    { anchor: [0.1, 1.3, 10.2], incoming: [-1.9, 1.32, 10.2], outgoing: [2.1, 1.28, 10.2] },
    { anchor: [3.8, 3.3, -0.2], incoming: [1.8, 3.3, 1.6], outgoing: [6, 3.3, -2] },
    { anchor: [12, 3.4, -3], incoming: [9, 3.4, -2.6], outgoing: [12, 3.4, -3] },
  ],
  camera: { position: [0, 3, 16], target: [0, 0, 0], fov: 21 },
};

const defaultPath: PathPoint[] = [
  {
    anchor: [-12.924, 3.135, 0.087],
    incoming: [-16.821, 1.73, -0.032],
    outgoing: [-9.027, 4.541, 0.206],
  },
  {
    anchor: [-5.93, 2.23, 4.171],
    incoming: [-7.916, 3.119, 0.849],
    outgoing: [-3.943, 1.341, 7.492],
  },
  {
    anchor: [0.411, 1.001, 10.456],
    incoming: [-4.464, 1.055, 10.456],
    outgoing: [5.286, 0.947, 10.456],
  },
  {
    anchor: [10.629, 3.231, -0.18],
    incoming: [4.886, 3.476, 1.249],
    outgoing: [16.373, 2.986, -1.61],
  },
  {
    anchor: [16.229, 6.667, -6.06],
    incoming: [16.229, 6.667, -6.06],
    outgoing: [16.229, 6.667, -6.06],
  },
];

const fills = ['--primary', '--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5'];

const vertex = `
varying vec2 at;
void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;

const fragment = `
uniform sampler2D map;
uniform float shape,radius,frost,edge,fade,sheen,seed,opacity,rim,filled;
uniform vec3 ink,blank,from0,to0,from1,to1;
uniform vec2 swaps;
varying vec2 at;
float near(vec3 a,vec3 b){
 return 1.-smoothstep(.025,.09,distance(pow(a,vec3(.4545)),pow(b,vec3(.4545))));
}
void main(){
 vec2 q=abs(at-.5)-.5+radius;
 float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
 float soft=fwidth(d);
 float alpha=1.-smoothstep(-soft,soft,d);
 if(alpha<=0.)discard;
 vec2 uv=at;
 if(shape>1.)uv.x=(uv.x-.5)/shape+.5;else uv.y=(uv.y-.5)*shape+.5;
 float mask=1.-smoothstep(0.,max(edge,.001),-d);
 vec3 colour=texture2D(map,uv).rgb;
 float blur=mask*frost;
 if(blur>.01){
  vec2 spread=exp2(blur)*1.5/vec2(textureSize(map,0));
  vec3 sum=textureLod(map,uv,blur).rgb;
  for(int i=0;i<8;i++){
   float a=float(i)*.7853982+seed*6.2831853;
   sum+=textureLod(map,uv+vec2(cos(a),sin(a))*spread,blur).rgb;
  }
  colour=mix(colour,sum/9.,smoothstep(0.,.3,mask));
 }
 colour=mix(colour,to0,near(colour,from0)*swaps.x);
 colour=mix(colour,to1,near(colour,from1)*swaps.y);
 colour=mix(blank,colour,filled);
 float line=1.-smoothstep(0.,.012,-d);
 colour=mix(colour,vec3(1.),sheen*(mask*.12+line*(.3+.7*smoothstep(.3,1.,at.y))));
 if(rim>0.)colour=mix(colour,ink,smoothstep(-rim-soft,-rim+soft,d));
 gl_FragColor=vec4(colour,alpha*(1.-fade*mask)*opacity);
 #include <colorspace_fragment>
}`;

const wrap = (value: number) => ((value % 1) + 1) % 1;
const ease = (from: number, to: number, rate: number, delta: number) =>
  from + (to - from) * (1 - Math.exp(-rate * delta));

type Options = Required<
  Pick<
    PathCarouselProps,
    | 'path'
    | 'loop'
    | 'count'
    | 'speed'
    | 'autoplay'
    | 'cardSize'
    | 'rotation'
    | 'depth'
    | 'roundness'
    | 'alignToPath'
    | 'drag'
    | 'wheel'
    | 'intro'
    | 'hover'
    | 'glass'
    | 'camera'
    | 'narrow'
    | 'parallax'
    | 'edge'
    | 'rim'
    | 'recolour'
    | 'tints'
  >
> & { sources: string[] };

/** What can change while the cards keep moving. */
type Live = Pick<Options, 'sources' | 'roundness' | 'rim' | 'edge' | 'recolour' | 'tints'>;

interface Controls {
  look: () => Live;
  playing: () => boolean;
  nudge: (amount: number) => void;
  point: (index: number | null) => void;
  pick: (index: number) => void;
}

function samples(view: StageView, path: PathPoint[], loop: boolean) {
  const { kit } = view;
  const curve = new kit.CurvePath<Vector3>();
  const point = (p: PathVector) => new kit.Vector3(...p);
  path.forEach((from, index) => {
    const to = path[index + 1] ?? (loop ? path[0] : undefined);
    if (!to) return;
    const piece = new kit.CubicBezierCurve3(
      point(from.anchor),
      point(from.outgoing),
      point(to.incoming),
      point(to.anchor),
    );
    piece.arcLengthDivisions = 1000;
    curve.add(piece);
  });
  return curve.getSpacedPoints(512);
}

function scene(options: Options, controls: Controls): StageBuild {
  return async (view) => {
    const { kit, host } = view;
    const loader = new kit.TextureLoader();
    loader.setCrossOrigin('anonymous');
    const swatches = options.sources.length
      ? []
      : fills.map((token) => {
          const canvas = Object.assign(document.createElement('canvas'), { width: 8, height: 8 });
          return { token, canvas, texture: new kit.CanvasTexture(canvas) };
        });
    const prepare = (texture: Texture) => {
      texture.colorSpace = kit.SRGBColorSpace;
      // Keeps a card readable when it is seen almost from the side.
      texture.anisotropy = view.renderer.capabilities.getMaxAnisotropy();
      return texture;
    };
    const load = (src: string) => loader.loadAsync(src).then(prepare);
    let live = controls.look();
    const empty = new kit.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    empty.needsUpdate = true;
    const textures: Texture[] = swatches.length
      ? swatches.map((swatch) => prepare(swatch.texture))
      : [empty];

    const world = new kit.Scene();
    world.add(new kit.AmbientLight(undefined, 1.8));
    const sun = new kit.DirectionalLight(undefined, 2);
    sun.position.set(3, 8, 5);
    world.add(sun);

    const camera = new kit.PerspectiveCamera(44, 1, 0.1, 200);
    let position: PathVector = options.camera.position;
    let target: PathVector = [0, 0, 0];
    const aim = (from: PathCarouselCamera) => {
      position = from.position;
      target = from.target ?? [0, 0, 0];
      camera.fov = from.fov ?? 44;
      camera.position.set(...position);
      camera.lookAt(...target);
    };
    aim(options.camera);

    let points = samples(view, options.path, options.loop);
    let slim = false;
    const last = points.length - 1;
    const tangent = new kit.Vector3();
    const read = (progress: number, into: Vector3) => {
      const at = Math.max(0, Math.min(1, progress)) * last;
      const index = Math.min(last - 1, Math.floor(at));
      const from = points[index] as Vector3;
      const to = points[index + 1] as Vector3;
      tangent.subVectors(to, from).normalize();
      return into.lerpVectors(from, to, at - index);
    };

    const plane = new kit.PlaneGeometry();
    const thick = options.depth > 0;
    const side = thick ? new kit.BoxGeometry(1, 1, options.depth) : null;
    const hitShape = new kit.PlaneGeometry(1, 1.3);
    const hidden = new kit.MeshBasicMaterial({ visible: false, side: kit.DoubleSide });
    const walls: MeshStandardMaterial[] = [];
    const glass = options.glass;
    // Shared by every card, so one repaint recolours them all.
    const colours = {
      ink: { value: new kit.Color() },
      from0: { value: new kit.Color() },
      to0: { value: new kit.Color() },
      from1: { value: new kit.Color() },
      to1: { value: new kit.Color() },
      swaps: { value: new kit.Vector2() },
    };

    const backs: { value: Color }[] = [];
    const blanks: { value: Color }[] = [];
    const cards = Array.from({ length: options.count }, (_, index) => {
      const texture = textures[index % textures.length] as Texture;
      const image = texture.image as { width: number; height: number };
      const seed = wrap(Math.sin((index + 1) * 12.9898) * 43758.5453);
      // Each card can carry its own shade of the first swapped colour.
      const back = { value: new kit.Color() };
      backs.push(back);
      const blank = { value: new kit.Color() };
      blanks.push(blank);
      const face = () =>
        new kit.ShaderMaterial({
          vertexShader: vertex,
          fragmentShader: fragment,
          transparent: true,
          side: thick ? kit.FrontSide : kit.DoubleSide,
          uniforms: {
            map: { value: texture },
            shape: { value: image.width / image.height || 1 },
            radius: { value: 0 },
            frost: { value: glass ? glass.blur : 0 },
            edge: { value: glass ? glass.edge : 0 },
            fade: { value: glass ? glass.fade : 0 },
            sheen: { value: glass ? glass.sheen : 0 },
            seed: { value: seed },
            opacity: { value: 0 },
            rim: { value: 0 },
            filled: { value: swatches.length ? 1 : 0 },
            blank,
            ...colours,
            to0: back,
          },
        });
      const holder = new kit.Group();
      holder.scale.setScalar(options.cardSize);
      const turned = new kit.Group();
      turned.rotation.y = kit.MathUtils.degToRad(options.rotation);
      const body = new kit.Group();
      const faces: ShaderMaterial[] = [];
      for (const way of thick ? [1, -1] : [1]) {
        const material = face();
        const mesh = new kit.Mesh(plane, material);
        mesh.position.z = thick ? way * (options.depth / 2 + 0.001) : 0;
        if (way < 0) mesh.rotation.y = Math.PI;
        faces.push(material);
        body.add(mesh);
      }
      let slab: Mesh | null = null;
      if (side) {
        const wall = new kit.MeshStandardMaterial({ roughness: 0.4, transparent: true });
        const none = new kit.MeshBasicMaterial({ visible: false });
        walls.push(wall);
        slab = new kit.Mesh(side, [wall, wall, wall, wall, none, none]);
        body.add(slab);
      }
      const hit = new kit.Mesh(hitShape, hidden);
      hit.userData.card = index;
      turned.add(body, hit);
      holder.add(turned);
      world.add(holder);
      const source = index % Math.max(1, live.sources.length);
      return {
        holder,
        body,
        hit,
        faces,
        wall: walls[index],
        slab,
        lift: 0,
        at: -1,
        source,
        seen: 0,
      };
    });

    const hits: Mesh[] = cards.map((card) => card.hit);
    const ray = new kit.Raycaster();
    const mouse = new kit.Vector2();
    const projected = new kit.Vector3();
    let width = 1;
    let height = 1;
    let phase = 0;
    let clock = 0;
    let velocity = 0;
    let boost = 0;
    let wanted = 1;
    let way = 1;
    let pace = 1;
    let held: {
      id: number;
      x: number;
      y: number;
      time: number;
      progress: number;
      from: [number, number];
    } | null = null;
    let pointed = -1;
    let sway = 0;
    let rise = 0;
    const under = (x: number, y: number) => {
      ray.setFromCamera(mouse.set(x, y), camera);
      return (ray.intersectObjects(hits, false)[0]?.object.userData.card ?? -1) as number;
    };

    const screen = (progress: number) => {
      read(progress, projected).project(camera);
      return { x: ((projected.x + 1) / 2) * width, y: ((1 - projected.y) / 2) * height };
    };
    const down = (event: PointerEvent) => {
      if (!options.drag || event.button !== 0) return;
      if ((event.target as Element).closest('button')) return;
      const box = host.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      let progress = 0;
      let best = Number.POSITIVE_INFINITY;
      for (let step = 0; step <= last; step += 1) {
        const spot = screen(step / last);
        const distance = (spot.x - x) ** 2 + (spot.y - y) ** 2;
        if (distance < best) {
          best = distance;
          progress = step / last;
        }
      }
      held = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        time: event.timeStamp,
        progress,
        from: [event.clientX, event.clientY],
      };
      velocity = 0;
      host.setPointerCapture(event.pointerId);
      view.wake();
    };
    const move = (event: PointerEvent) => {
      if (!held || held.id !== event.pointerId) return;
      const from = screen(Math.max(0, held.progress - 1 / last));
      const to = screen(Math.min(1, held.progress + 1 / last));
      const span = Math.min(1, held.progress + 1 / last) - Math.max(0, held.progress - 1 / last);
      const dx = (to.x - from.x) / span;
      const dy = (to.y - from.y) / span;
      const long = dx * dx + dy * dy;
      const raw = long ? ((event.clientX - held.x) * dx + (event.clientY - held.y) * dy) / long : 0;
      const step = Math.max(-0.05, Math.min(0.05, raw));
      phase += step;
      const seconds = Math.max(0.008, (event.timeStamp - held.time) / 1000);
      velocity = Math.max(-2, Math.min(2, step / seconds));
      held = {
        id: held.id,
        x: event.clientX,
        y: event.clientY,
        time: event.timeStamp,
        progress: wrap(held.progress + step),
        from: held.from,
      };
      view.wake();
    };
    const up = (event: PointerEvent) => {
      if (held?.id !== event.pointerId) return;
      if (event.type === 'pointercancel' || event.timeStamp - held.time > 100) velocity = 0;
      const moved = Math.hypot(event.clientX - held.from[0], event.clientY - held.from[1]);
      if (event.type === 'pointerup' && moved < 6) {
        const box = host.getBoundingClientRect();
        const card = under(
          ((event.clientX - box.left) / box.width) * 2 - 1,
          1 - ((event.clientY - box.top) / box.height) * 2,
        );
        velocity = 0;
        const source = cards[card]?.source;
        if (source !== undefined) controls.pick(source);
      }
      held = null;
      view.wake();
    };
    const spin = (event: WheelEvent) => {
      const pixels = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      if (!options.wheel || !pixels) return;
      wanted = Math.sign(pixels);
      boost = Math.min(30, boost + Math.abs(pixels) * 0.08);
      view.wake();
    };
    host.addEventListener('pointerdown', down);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerup', up);
    host.addEventListener('pointercancel', up);
    host.addEventListener('wheel', spin, { passive: true });
    controls.nudge = (amount) => {
      velocity += amount;
      view.wake();
    };

    const spot = new kit.Vector3();
    const near = cards
      .map((_, index) => ({
        index,
        away: read(index / options.count, spot).distanceTo(camera.position),
      }))
      .sort((a, b) => a.away - b.away)
      .map(({ index }) => index);
    const turn = new Map(near.map((index, place) => [index, place]));
    const stagger = Math.min(0.04, 0.8 / options.count);
    let next = options.count;
    let gone = false;
    const show = (faces: ShaderMaterial[], texture: Texture) => {
      const image = texture.image as { width: number; height: number };
      for (const { uniforms } of faces) {
        if (uniforms.map) uniforms.map.value = texture;
        if (uniforms.shape) uniforms.shape.value = image.width / image.height || 1;
      }
    };
    const change = async (faces: ShaderMaterial[]) => {
      const source = next++ % live.sources.length;
      const texture = await load(live.sources[source] as string).catch(() => null);
      if (!texture) return;
      if (gone) return texture.dispose();
      const old = faces[0]?.uniforms.map?.value as Texture | undefined;
      show(faces, texture);
      old?.dispose();
      const card = cards.find((item) => item.faces === faces);
      if (card) {
        card.source = source;
        card.seen ||= 1;
      }
      view.wake();
    };

    const paint = () => {
      const { edge, recolour, tints, rim, roundness } = live;
      colours.ink.value.copy(view.colour(edge));
      const [first, second] = recolour;
      colours.swaps.value.set(first ? 1 : 0, second ? 1 : 0);
      if (first) colours.from0.value.copy(view.colour(first.from));
      if (second) {
        colours.from1.value.copy(view.colour(second.from));
        colours.to1.value.copy(view.colour(second.to));
      }
      backs.forEach((back, index) => {
        if (!first) return;
        back.value.copy(view.colour(first.to));
        const tint = tints.colours[index % Math.max(1, tints.colours.length)];
        if (tint) back.value.lerp(view.colour(tint), tints.amount);
      });
      blanks.forEach((blank, index) => {
        blank.value.copy(first ? (backs[index]?.value ?? blank.value) : view.colour(edge));
      });
      for (const card of cards) {
        // Square walls would stick out past rounded corners.
        if (card.slab) card.slab.visible = !roundness;
        for (const { uniforms } of card.faces) {
          if (uniforms.radius) uniforms.radius.value = Math.max(0, Math.min(0.5, roundness));
          if (uniforms.rim) uniforms.rim.value = rim;
        }
      }
      for (const { token, canvas, texture } of swatches) {
        const paper = canvas.getContext('2d');
        if (!paper) continue;
        paper.fillStyle = `#${view.colour(token).getHexString()}`;
        paper.fillRect(0, 0, canvas.width, canvas.height);
        texture.needsUpdate = true;
      }
      for (const wall of walls) wall.color.copy(view.colour(edge));
    };

    const landed: { texture: Texture; src: string; source: number }[] = [];
    const place = () => {
      const began = performance.now();
      while (landed.length && performance.now() - began < 5) {
        const { texture, src, source } = landed.shift() as (typeof landed)[number];
        const waiting = cards.filter((card) => card.source === source && !card.seen);
        if (!waiting.length || asked.sources[source] !== src) {
          texture.dispose();
          continue;
        }
        view.renderer.initTexture(texture);
        for (const card of waiting) {
          card.seen = 1;
          show(card.faces, texture);
        }
      }
    };
    const fetchAll = async () => {
      const queue = [...new Set(near.map((index) => cards[index]?.source ?? 0))];
      const worker = async () => {
        for (let source = queue.shift(); source !== undefined; source = queue.shift()) {
          const src = live.sources[source];
          if (gone || !src) return;
          const texture = await load(src).catch(() => null);
          if (!texture) continue;
          await (texture.image as HTMLImageElement).decode?.().catch(() => {});
          if (gone) return texture.dispose();
          landed.push({ texture, src, source });
          view.wake();
        }
      };
      await Promise.all(Array.from({ length: 24 }, worker));
    };

    let asked = live;
    let signature = JSON.stringify(live);
    /** Takes new colours, corners and pictures without starting the cards again. */
    const refresh = async () => {
      const next = controls.look();
      const text = JSON.stringify(next);
      if (text === signature) return;
      signature = text;
      asked = next;
      const fresh = new Map<string, Texture>();
      if (next.sources.join() !== live.sources.join() && next.sources.length) {
        const wantedSources = new Set(
          cards.map((card) => next.sources[card.source % next.sources.length] as string),
        );
        await Promise.all(
          [...wantedSources].map(async (src) => {
            const texture = await load(src).catch(() => null);
            if (texture) fresh.set(src, texture);
          }),
        );
      }
      // A newer change arrived while the pictures were on their way.
      if (gone || asked !== next) {
        for (const texture of fresh.values()) texture.dispose();
        return;
      }
      const old = new Set<Texture>();
      for (const card of cards) {
        const texture = fresh.get(next.sources[card.source % next.sources.length] ?? '');
        if (!texture) continue;
        old.add(card.faces[0]?.uniforms.map?.value as Texture);
        card.seen ||= 1;
        show(card.faces, texture);
      }
      for (const texture of old) texture.dispose();
      live = next;
      paint();
      view.wake();
    };

    if (live.sources.length) void fetchAll();

    return {
      scene: world,
      camera,
      resize(nextWidth, nextHeight) {
        width = nextWidth;
        height = nextHeight;
        camera.aspect = width / height;
        const { narrow } = options;
        if (narrow && slim !== camera.aspect < 0.9) {
          slim = !slim;
          points = samples(view, slim ? narrow.path : options.path, options.loop);
          aim(slim ? narrow.camera : options.camera);
        }
        camera.zoom = Math.min(1, camera.aspect / 1.35);
        camera.updateProjectionMatrix();
      },
      paint,
      frame(delta) {
        void refresh();
        place();
        clock += delta;
        const settings = options.hover;
        let over = -1;
        if (settings && view.pointer.inside && !held) over = under(view.pointer.x, view.pointer.y);
        if (over !== pointed) {
          pointed = over;
          controls.point(cards[over]?.source ?? null);
          host.style.cursor = over >= 0 ? 'pointer' : '';
        }
        // The camera leans a little towards the pointer.
        const leaning = options.parallax && !view.still && view.pointer.inside && !held;
        const acrossTo = leaning ? view.pointer.x * options.parallax : 0;
        const upTo = leaning ? view.pointer.y * options.parallax * 0.4 : 0;
        sway = ease(sway, acrossTo, 3, delta);
        rise = ease(rise, upTo, 3, delta);
        if (options.parallax) {
          camera.position.set(position[0] + sway, position[1] + rise, position[2]);
          camera.lookAt(...target);
        }
        const rate = settings ? 3 / settings.duration : 12;
        pace = ease(pace, settings && over >= 0 ? settings.speed : 1, rate, delta);
        way = ease(way, wanted, 6, delta);
        boost *= Math.exp(-2.5 * delta);
        if (boost < 0.01) boost = 0;
        const playing = options.autoplay && !view.still && controls.playing();
        if (!held) {
          phase += delta * options.speed * 0.025 * pace * way * ((playing ? 1 : 0) + boost);
          phase += velocity * delta * pace;
          velocity *= Math.exp(-5 * delta);
          if (Math.abs(velocity) < 0.00002) velocity = 0;
        }
        let settling = Math.abs(sway - acrossTo) + Math.abs(rise - upTo) > 0.002;
        cards.forEach((card, index) => {
          const delay = (turn.get(index) ?? 0) * stagger;
          const t =
            view.still || !options.intro ? 1 : Math.max(0, Math.min(1, (clock - delay) / 0.7));
          if (t < 1) settling = true;
          const shown = 1 - (1 - t) ** 3;
          if (card.seen && card.seen < 2) {
            card.seen = view.still ? 2 : Math.min(2, card.seen + delta * 3.5);
            settling = true;
          }
          for (const { uniforms } of card.faces) {
            if (uniforms.opacity) uniforms.opacity.value = shown;
            if (uniforms.filled && card.seen) uniforms.filled.value = card.seen - 1;
          }
          if (card.wall) card.wall.opacity = shown;
          const progress = wrap(phase + index / options.count);
          // A jump from one end to the other happens out of sight.
          if (live.sources.length > options.count && card.at >= 0) {
            if (Math.abs(progress - card.at) > 0.5) void change(card.faces);
          }
          card.at = progress;
          read(progress, card.holder.position);
          card.holder.rotation.y = options.alignToPath ? Math.atan2(-tangent.z, tangent.x) : 0;
          const lift = settings && index === over ? settings.lift : 0;
          card.lift = view.still ? lift : ease(card.lift, lift, rate, delta);
          if (Math.abs(card.lift - lift) > 0.001) settling = true;
          card.body.position.y = card.lift / options.cardSize;
        });
        return Boolean(playing || held || velocity || boost || settling || landed.length);
      },
      dispose() {
        gone = true;
        empty.dispose();
        for (const { texture } of landed) texture.dispose();
        host.removeEventListener('pointerdown', down);
        host.removeEventListener('pointermove', move);
        host.removeEventListener('pointerup', up);
        host.removeEventListener('pointercancel', up);
        host.removeEventListener('wheel', spin);
      },
    };
  };
}

export function PathCarousel({
  pictures = [],
  path,
  loop = false,
  count = 100,
  speed = -0.7,
  autoplay = true,
  cardSize = 1.1,
  rotation = 90,
  depth = 0.015,
  roundness = 0,
  alignToPath = true,
  drag = true,
  wheel = false,
  intro = true,
  hover = { lift: 0.3, duration: 0.25, speed: 0.2 },
  glass = { blur: 2.2, edge: 0.11, fade: 0.23, sheen: 0.05 },
  camera,
  narrow = path || camera ? false : defaultNarrow,
  parallax = 0,
  edge = '--muted',
  rim = 0,
  recolour = [],
  tints = { colours: [], amount: 0 },
  onPoint,
  onPick,
  labels,
  className,
  ...props
}: PathCarouselProps) {
  const t = useMessages('pathCarousel', pathCarouselMessages, labels);
  const still = useReducedMotion() ?? false;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const playing = useRef(true);
  const controls = useRef<Controls>({
    look: () => ({ sources: [], roundness: 0, rim: 0, edge, recolour: [], tints }),
    playing: () => playing.current,
    nudge: () => {},
    point: () => {},
    pick: () => {},
  });
  controls.current.point = (index) => onPoint?.(index === null ? null : (pictures[index] ?? null));
  controls.current.pick = (index) => {
    const picture = pictures[index];
    if (picture) onPick?.(picture);
  };
  const look: Live = {
    sources: pictures.map((picture) => picture.src),
    roundness,
    rim,
    edge,
    recolour,
    tints,
  };
  controls.current.look = () => look;
  // Only these start the scene again. Everything in `look` changes in place.
  const options = {
    path: path ?? defaultPath,
    loop,
    count,
    speed,
    autoplay,
    cardSize,
    rotation,
    depth,
    alignToPath,
    drag,
    wheel,
    intro,
    hover,
    glass,
    camera: camera ?? defaultCamera,
    narrow,
    parallax,
  };
  const { state, wake } = useThreeStage(canvas, scene({ ...options, ...look }, controls.current), {
    still,
    version: JSON.stringify([options, look.sources.length]),
  });
  useEffect(wake);

  const keys = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    controls.current.nudge(event.key === 'ArrowLeft' ? -0.12 : 0.12);
  };

  return (
    <div {...props} className={cn('relative h-[28rem] w-full overflow-hidden', className)}>
      <section
        aria-label={t('region')}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: arrow keys need focus
        tabIndex={0}
        onKeyDown={keys}
        className="absolute inset-0 cursor-grab touch-pan-y select-none rounded-[inherit] focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 active:cursor-grabbing"
      >
        <canvas ref={canvas} className="size-full" />
      </section>
      {pictures.length ? (
        <ul
          className={state === 'failed' ? 'absolute inset-0 flex gap-2 overflow-x-auto' : 'sr-only'}
        >
          {pictures
            .filter((picture) => state === 'failed' || picture.alt)
            .map((picture) => (
              <li key={picture.src} className="shrink-0">
                {state === 'failed' ? (
                  <img src={picture.src} alt={picture.alt} className="h-full w-auto object-cover" />
                ) : (
                  picture.alt
                )}
              </li>
            ))}
        </ul>
      ) : null}
      {autoplay && !still ? (
        <button
          type="button"
          aria-label={paused ? t('play') : t('pause')}
          onClick={() => {
            playing.current = paused;
            setPaused(!paused);
            wake();
          }}
          className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-full border bg-card text-card-foreground shadow-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
        >
          {paused ? (
            <Play aria-hidden="true" className="size-4" />
          ) : (
            <Pause aria-hidden="true" className="size-4" />
          )}
        </button>
      ) : null}
    </div>
  );
}
