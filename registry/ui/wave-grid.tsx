'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentPropsWithRef, useRef } from 'react';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';

export interface WaveGridProps extends ComponentPropsWithRef<'div'> {
  cells?: number;
  height?: number;
  speed?: number;
  base?: string;
  colour?: string;
}

const RIPPLES = 40;

const vertex = `
attribute vec2 cell;
uniform vec4 ripples[${RIPPLES}];
uniform int used;
uniform float tall;
varying float lift;
varying float beside;
varying float above;
varying vec2 face;
varying vec3 facing;
varying float deep;
float level(vec2 at){
 vec2 p=at+.2*(fract(sin(vec2(dot(at,vec2(127.1,311.7)),dot(at,vec2(269.5,183.3))))*43758.5453)-.5);
 float h=0.,all=0.;
 for(int i=0;i<${RIPPLES};i++){
  if(i>=used)break;
  vec4 r=ripples[i];
  float d=length(p-r.xy);
  float ring=d-r.z*6.;
  float w=exp(-ring*ring/9.)*exp(-r.z*.5)/(1.+d*.1)*r.w;
  h+=w*cos(1.2*ring);
  all+=w;
 }
 return clamp(h/max(all,1.)*tall,-.6,.6);
}
void main(){
 lift=level(cell);
 beside=level(cell+vec2(-1.,0.));
 above=level(cell+vec2(0.,-1.));
 face=position.xz+.5;
 facing=normal;
 vec3 p=position;
 deep=step(p.y,0.);
 p.y+=lift;
 p.xz+=cell;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;

const fragment = `
uniform vec3 base;
uniform vec3 high;
uniform vec2 size;
varying float lift;
varying float beside;
varying float above;
varying vec2 face;
varying vec3 facing;
varying float deep;
void main(){
 vec3 c=mix(base,high,smoothstep(0.,.42,lift));
 if(facing.y>.5){
  vec2 rim=min(face,1.-face);
  c*=.86+.14*smoothstep(.0,.035,min(rim.x,rim.y));
  float left=1.-smoothstep(0.,max(.001,(beside-lift)*1.5),face.x);
  float top=1.-smoothstep(0.,max(.001,(above-lift)*1.1),face.y);
  c*=1.-.34*clamp(max(left*step(.004,beside-lift),top*step(.004,above-lift)),0.,1.);
 }else{
  c*=.62-.3*deep+.12*facing.x;
 }
 float edge=smoothstep(.3,.78,distance(gl_FragCoord.xy/size,vec2(.5)));
 gl_FragColor=vec4(c*(1.-edge*.26),1.);
 #include <colorspace_fragment>
}`;

export function WaveGrid({
  cells = 40,
  height = 1,
  speed = 1,
  base = '--card',
  colour = '--info',
  className,
  children,
  ...props
}: WaveGridProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = Boolean(useReducedMotion());

  const build: StageBuild = (view) => {
    const { kit, pointer } = view;
    const count = Math.min(56, Math.max(8, Math.round(cells)));
    const scene = new kit.Scene();
    const camera = new kit.PerspectiveCamera(40, 1, 1, 160);
    const box = new kit.BoxGeometry(1, 3, 1);
    const shape = new kit.InstancedBufferGeometry();
    shape.index = box.index;
    shape.setAttribute('position', box.getAttribute('position'));
    shape.setAttribute('normal', box.getAttribute('normal'));
    shape.instanceCount = count * count;
    const cell = new Float32Array(count * count * 2);
    for (let at = 0; at < count * count; at += 1) {
      cell[at * 2] = (at % count) - (count - 1) / 2;
      cell[at * 2 + 1] = Math.floor(at / count) - (count - 1) / 2;
    }
    shape.setAttribute('cell', new kit.InstancedBufferAttribute(cell, 2));
    const ripples = Array.from({ length: RIPPLES }, () => new kit.Vector4(0, 0, 9, 0));
    const uniforms = {
      ripples: { value: ripples },
      used: { value: 0 },
      tall: { value: height * 0.5 },
      size: { value: new kit.Vector2(1, 1) },
      base: { value: new kit.Color() },
      high: { value: new kit.Color() },
    };
    const mesh = new kit.Mesh(
      shape,
      new kit.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment }),
    );
    mesh.frustumCulled = false;
    scene.add(mesh);
    const ground = new kit.Plane(new kit.Vector3(0, 1, 0), -1.5);
    const ray = new kit.Raycaster();
    const spot = new kit.Vector2();
    const hit = new kit.Vector3();
    let live: { x: number; z: number; age: number; power: number }[] = [];
    let quiet = 9;
    let lean = 0;
    let nod = 0;
    let last: { x: number; z: number } | null = null;
    let distance = 30;
    const drop = (x: number, z: number, power: number) => {
      if (live.length >= RIPPLES) live.shift();
      live.push({ x, z, age: 0, power });
    };
    const send = () => {
      live.forEach((ripple, at) => {
        ripples[at]?.set(ripple.x, ripple.z, ripple.age, ripple.power);
      });
      uniforms.used.value = live.length;
    };
    const aim = () => {
      const side = lean * Math.PI * 0.05;
      const front = nod * Math.PI * 0.03;
      camera.up.set(0, 0, -1);
      camera.position.set(
        -distance * Math.cos(front) * Math.sin(side),
        distance * Math.cos(front) * Math.cos(side),
        distance * Math.sin(front),
      );
      camera.lookAt(0, 0, 0);
    };

    return {
      scene,
      camera,
      resize(width, tall) {
        camera.aspect = width / tall;
        const half = Math.tan((camera.fov * Math.PI) / 360);
        const reach = Math.min(count / 2 / half, count / 2 / (half * camera.aspect));
        distance = reach * 0.88 + 1.5;
        camera.updateProjectionMatrix();
        aim();
      },
      paint() {
        uniforms.base.value.copy(view.colour(base));
        uniforms.high.value.copy(view.colour(colour));
      },
      frame(delta) {
        const sheet = canvas.current;
        if (sheet) uniforms.size.value.set(sheet.width, sheet.height);
        if (view.still) {
          live = [
            { x: -4, z: 0, age: 0.7, power: 1 },
            { x: 9, z: -3, age: 0.35, power: 1 },
          ];
          send();
          return false;
        }
        for (const ripple of live) ripple.age += delta * speed;
        live = live.filter((ripple) => ripple.age < 7);
        const ease = 1 - Math.exp(-delta * 2.5);
        lean += ((pointer.inside ? pointer.x : 0) - lean) * ease;
        nod += ((pointer.inside ? pointer.y : 0) - nod) * ease;
        aim();
        quiet += delta;
        if (pointer.inside) {
          camera.updateMatrixWorld();
          ray.setFromCamera(spot.set(pointer.x, pointer.y), camera);
          if (ray.ray.intersectPlane(ground, hit)) {
            const gap = last ? Math.hypot(hit.x - last.x, hit.z - last.z) : 1;
            if (gap > 0.45) {
              last = { x: hit.x, z: hit.z };
              drop(hit.x, hit.z, Math.min(1, gap * 0.45));
              quiet = 0;
            }
          }
        } else {
          last = null;
        }
        if (quiet > 1.5) {
          quiet = 0.2;
          drop((Math.random() - 0.5) * count * 0.6, (Math.random() - 0.5) * count * 0.4, 1);
        }
        send();
        return true;
      },
    };
  };

  const { state } = useThreeStage(canvas, build, {
    still,
    version: `${cells} ${height} ${speed} ${base} ${colour}`,
  });

  return (
    <div
      data-slot="wave-grid"
      data-state={state}
      {...props}
      className={cn('relative isolate overflow-hidden bg-card', className)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:32px_32px]"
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
