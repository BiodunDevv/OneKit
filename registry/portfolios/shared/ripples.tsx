'use client';

import { useEffect, useRef, useState } from 'react';
import type { Texture } from 'three';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { type PhotoInfo, photoAt } from './photo';
import { useStill } from './still';

const many = 12;
const life = 1.5;

const vertex = `
varying vec2 at;
void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`;

const fragment = `
uniform sampler2D photo;
uniform vec2 fit;
uniform float ratio;
uniform float size;
uniform vec4 rings[${many}];
varying vec2 at;
void main(){
 vec2 push=vec2(0.);
 for(int i=0;i<${many};i++){
  vec4 ring=rings[i];
  if(ring.w<=0.)continue;
  vec2 p=(at-ring.xy)*vec2(ratio,1.);
  float d=length(p);
  float far=d-ring.z*.3*size;
  float wave=sin(far*62./size)*exp(-far*far*190./(size*size));
  float calm=1.-ring.z/${life.toFixed(1)};
  push+=p/max(d,.001)*wave*calm*calm*ring.w*smoothstep(0.,.05*size,d);
 }
 push*=.016*size;
 float seen=smoothstep(.0003,.0016,length(push));
 vec2 uv=clamp(at-push/vec2(ratio,1.),0.,1.);
 vec3 c=texture2D(photo,(uv-.5)*fit+.5).rgb;
 c+=max(0.,dot(push,vec2(-.6,.8)))*9.;
 gl_FragColor=vec4(min(c,1.)*seen,seen);
}`;

interface Store {
  move: (event: PointerEvent) => void;
  swap: (src: string) => void;
}

function Water({ photo }: { photo: PhotoInfo }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const store = useRef<Store | null>(null);
  const src = useRef(photo.src);

  const build: StageBuild = (view) => {
    const { kit, renderer } = view;
    const host = view.host.parentElement ?? view.host;
    const scene = new kit.Scene();
    const camera = new kit.Camera();
    const blank = new kit.Texture();
    const rings = Array.from({ length: many }, () => new kit.Vector4(0, 0, 0, 0));
    const uniforms = {
      photo: { value: blank as Texture },
      fit: { value: new kit.Vector2(1, 1) },
      ratio: { value: 1 },
      size: { value: 1 },
      rings: { value: rings },
    };
    const mesh = new kit.Mesh(
      new kit.PlaneGeometry(2, 2),
      new kit.ShaderMaterial({
        uniforms,
        vertexShader: vertex,
        fragmentShader: fragment,
        depthTest: false,
      }),
    );
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);
    const pictures = new Map<string, Texture | null>();
    let gone = false;
    let next = 0;
    let before = { x: -9, y: -9 };
    let ready = 0;

    const fit = () => {
      const image = uniforms.photo.value.image as HTMLImageElement | null;
      if (!image?.naturalWidth) return;
      const shape = image.naturalWidth / image.naturalHeight;
      const ratio = uniforms.ratio.value;
      uniforms.fit.value.set(Math.min(1, ratio / shape), Math.min(1, shape / ratio));
    };
    const load = async (name: string) => {
      if (pictures.has(name)) return;
      pictures.set(name, null);
      const plain = photoAt(name, 1200);
      const drawn = [...host.querySelectorAll('img')].find(
        (image) => image.getAttribute('src') === plain,
      );
      try {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = drawn?.currentSrc || plain;
        await image.decode();
        if (gone) return;
        const texture = new kit.Texture(image);
        texture.generateMipmaps = false;
        texture.minFilter = kit.LinearFilter;
        texture.needsUpdate = true;
        renderer.initTexture(texture);
        pictures.set(name, texture);
      } catch {}
    };
    const still = () => {
      for (const ring of rings) ring.w = 0;
    };
    store.current = {
      move(event) {
        if (event.pointerType !== 'mouse' || performance.now() < ready) return;
        const picture = pictures.get(src.current);
        if (!picture) {
          load(src.current);
          return;
        }
        const box = host.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = 1 - (event.clientY - box.top) / box.height;
        if (x < 0 || x > 1 || y < 0 || y > 1) return;
        const gap = Math.hypot((x - before.x) * uniforms.ratio.value, y - before.y);
        if (gap < 0.05 * uniforms.size.value) return;
        before = { x, y };
        if (uniforms.photo.value !== picture) {
          uniforms.photo.value = picture;
          fit();
        }
        rings[next]?.set(x, y, 0, Math.min(1, 0.45 + gap * 3));
        next = (next + 1) % many;
        view.wake();
      },
      swap(name) {
        still();
        ready = performance.now() + 1300;
        load(name);
        view.wake();
      },
    };
    load(src.current);

    return {
      scene,
      camera,
      resize(width, height) {
        uniforms.ratio.value = width / height;
        uniforms.size.value = Math.min(1, 620 / height);
        fit();
      },
      frame(delta) {
        let busy = false;
        for (const ring of rings) {
          if (ring.w <= 0) continue;
          ring.z += delta;
          if (ring.z >= life) ring.w = 0;
          else busy = true;
        }
        mesh.visible = busy;
        return busy;
      },
      dispose() {
        gone = true;
        store.current = null;
        blank.dispose();
        for (const texture of pictures.values()) texture?.dispose();
      },
    };
  };

  useThreeStage(canvas, build, { still: false });

  useEffect(() => {
    if (src.current === photo.src) return;
    src.current = photo.src;
    store.current?.swap(photo.src);
  }, [photo.src]);

  useEffect(() => {
    const area = canvas.current?.closest('section') ?? canvas.current?.parentElement?.parentElement;
    if (!area) return;
    const move = (event: PointerEvent) => store.current?.move(event);
    area.addEventListener('pointermove', move, { passive: true });
    return () => area.removeEventListener('pointermove', move);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <canvas ref={canvas} className="size-full" />
    </div>
  );
}

export function Ripples({ photo }: { photo: PhotoInfo }) {
  const still = useStill();
  const [mouse, setMouse] = useState(false);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let idle = 0;
    const timer = setTimeout(() => {
      const start = () => setMouse(true);
      if ('requestIdleCallback' in window) idle = requestIdleCallback(start, { timeout: 2000 });
      else start();
    }, 1500);
    return () => {
      clearTimeout(timer);
      if (idle) cancelIdleCallback(idle);
    };
  }, []);

  return mouse && !still ? <Water photo={photo} /> : null;
}
