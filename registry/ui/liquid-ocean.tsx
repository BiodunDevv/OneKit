'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentPropsWithRef, useRef } from 'react';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';

export interface LiquidOceanProps extends ComponentPropsWithRef<'div'> {
  waves?: number;
  speed?: number;
  boxes?: number;
  lines?: boolean;
  colour?: string;
}

const SIZE = 30;
const DETAIL = 40;

const swell = `
uniform float clock;
uniform float tall;
float swell(vec2 p){
 return tall*(.085*sin(p.x*.8+clock*1.1)+.07*sin(p.y*1.1-clock*.9+p.x*.4)+.035*sin((p.x+p.y)*2.1+clock*1.7));
}`;

const waterVertex = `${swell}
attribute float seed;
varying vec3 world;
void main(){
 vec3 p=position;
 p.y=swell(p.xz)+tall*.06*sin(seed*6.283+clock*(1.+seed));
 p.x+=.16*cos(seed*20.+clock);
 vec4 w=modelMatrix*vec4(p,1.);
 world=w.xyz;
 gl_Position=projectionMatrix*viewMatrix*w;
}`;

const boxVertex = `
varying vec3 world;
void main(){
 vec4 w=modelMatrix*vec4(position,1.);
 world=w.xyz;
 gl_Position=projectionMatrix*viewMatrix*w;
}`;

const fragment = `
uniform vec3 body;
uniform vec3 back;
uniform vec3 light;
uniform float glow;
varying vec3 world;
void main(){
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));
 vec3 eye=normalize(cameraPosition-world);
 float lamp=max(0.,dot(n,normalize(vec3(-.5,.8,-.35))));
 float shine=pow(max(0.,dot(reflect(-normalize(vec3(.12,.34,-1.)),n),eye)),14.);
 vec3 c=body*(.2+.42*lamp)+mix(body,light,.2)*shine*.7;
 c=mix(c,mix(body,light,.25)*1.1,glow);
 float far=smoothstep(7.,17.,length(cameraPosition-world));
 gl_FragColor=vec4(mix(c,back,far),1.);
 #include <colorspace_fragment>
}`;

export function LiquidOcean({
  waves = 1,
  speed = 1,
  boxes = 5,
  lines = true,
  colour = '--info',
  className,
  children,
  ...props
}: LiquidOceanProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = Boolean(useReducedMotion());

  const build: StageBuild = (view) => {
    const { kit, pointer } = view;
    const scene = new kit.Scene();
    const camera = new kit.PerspectiveCamera(26, 1, 0.5, 40);
    const world = new kit.Group();
    scene.add(world);
    const shared = {
      clock: { value: 4 },
      tall: { value: waves },
      body: { value: new kit.Color() },
      back: { value: new kit.Color() },
      light: { value: new kit.Color() },
    };
    const water = new kit.PlaneGeometry(SIZE, SIZE, DETAIL, DETAIL).rotateX(-Math.PI / 2);
    const spots = water.getAttribute('position').count;
    const seeds = new Float32Array(spots);
    for (let at = 0; at < spots; at += 1) seeds[at] = (Math.sin(at * 91.7) * 43758.5) % 1;
    water.setAttribute('seed', new kit.BufferAttribute(seeds, 1));
    const surface = new kit.Mesh(
      water,
      new kit.ShaderMaterial({
        uniforms: { ...shared, glow: { value: 0 } },
        vertexShader: waterVertex,
        fragmentShader: fragment,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
    );
    surface.frustumCulled = false;
    world.add(surface);
    if (lines) {
      const threads = new kit.Mesh(
        water,
        new kit.ShaderMaterial({
          uniforms: { ...shared, glow: { value: 0.75 } },
          vertexShader: waterVertex,
          fragmentShader: fragment,
          wireframe: true,
        }),
      );
      threads.frustumCulled = false;
      world.add(threads);
    }
    const block = new kit.BoxGeometry(1, 1, 1);
    const skin = new kit.ShaderMaterial({
      uniforms: { ...shared, glow: { value: 0.12 } },
      vertexShader: boxVertex,
      fragmentShader: fragment,
    });
    const floats = Array.from({ length: Math.max(0, Math.min(24, boxes)) }, (_, at) => {
      const mesh = new kit.Mesh(block, skin);
      const angle = at * 2.4;
      const out = 1.5 + Math.sqrt(at) * 1.5;
      const wide = 0.25 + ((at * 37) % 10) / 18;
      mesh.position.set(Math.cos(angle) * out, 0, Math.sin(angle) * out);
      mesh.scale.set(wide, 0.7 + ((at * 53) % 10) / 6, wide);
      mesh.rotation.y = at;
      world.add(mesh);
      return mesh;
    });
    let lean = 0;
    let lift = 0;
    const level = (x: number, z: number, t: number) =>
      waves *
      (0.085 * Math.sin(x * 0.9 + t * 1.1) +
        0.07 * Math.sin(z * 1.2 - t * 0.9 + x * 0.4) +
        0.035 * Math.sin((x + z) * 2.1 + t * 1.7));
    const set = (t: number) => {
      shared.clock.value = t;
      floats.forEach((mesh, at) => {
        const { x, z } = mesh.position;
        const here = level(x, z, t);
        mesh.position.y = here + mesh.scale.y * 0.12;
        mesh.rotation.z = (level(x + 0.4, z, t) - here) * 1.4 + Math.sin(t * 0.7 + at) * 0.05;
        mesh.rotation.x = (here - level(x, z + 0.4, t)) * 1.4;
      });
    };
    const aim = () => {
      camera.position.set(lean * 1.4, 2 + lift * 0.6, 10);
      camera.lookAt(0, 0.25, 0);
    };

    return {
      scene,
      camera,
      resize(width, height) {
        camera.aspect = width / height;
        camera.fov = camera.aspect < 1 ? 34 : 22;
        camera.updateProjectionMatrix();
        aim();
      },
      paint() {
        shared.body.value.copy(view.colour(colour));
        shared.back.value.copy(view.colour('--background'));
        shared.light.value.copy(view.colour('--foreground'));
      },
      frame(delta, elapsed) {
        if (view.still) {
          set(4);
          return false;
        }
        set(4 + elapsed * speed);
        world.rotation.y = elapsed * 0.05 * speed;
        const ease = 1 - Math.exp(-delta * 3);
        lean += ((pointer.inside ? pointer.x : 0) - lean) * ease;
        lift += ((pointer.inside ? pointer.y : 0) - lift) * ease;
        aim();
        return true;
      },
    };
  };

  const { state } = useThreeStage(canvas, build, {
    still,
    version: `${waves} ${speed} ${boxes} ${lines} ${colour}`,
  });

  return (
    <div
      data-slot="liquid-ocean"
      data-state={state}
      {...props}
      className={cn('relative isolate overflow-hidden bg-background', className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-0 -z-20 bg-linear-to-b from-background via-info/20 to-info/60',
          state === 'ready' && 'opacity-0',
        )}
      />
      <canvas
        ref={canvas}
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 size-full transition-opacity duration-500 motion-reduce:transition-none',
          state === 'ready' ? 'opacity-100' : 'opacity-0',
        )}
      />
      {children}
    </div>
  );
}
