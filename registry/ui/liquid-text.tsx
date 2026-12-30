'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentPropsWithRef, type ElementType, useRef } from 'react';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';

export interface LiquidTextProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  text: string;
  as?: ElementType;
  tilt?: boolean;
  colour?: string;
}

const WIDE = 10;

const vertex = `
uniform vec2 spot;
uniform float push;
uniform float reach;
varying vec2 at;
varying float lift;
void main(){
 at=uv;
 float d=length(position.xy-spot)/reach;
 float k=clamp(1.-d,0.,1.);
 lift=push*(k<.5?4.*k*k*k:1.-pow(-2.*k+2.,3.)/2.);
 vec3 p=position;
 p.xy+=(p.xy-spot)*lift*.12;
 p.z+=lift*1.5;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;

const fragment = `
uniform sampler2D words;
uniform vec3 ink;
uniform vec3 warm;
varying vec2 at;
varying float lift;
void main(){
 float a=texture2D(words,at).a;
 if(a<.01)discard;
 gl_FragColor=vec4(mix(ink,warm,smoothstep(.05,.9,lift)),a);
 #include <colorspace_fragment>
}`;

export function LiquidText({
  text,
  as: Comp = 'p',
  tilt = true,
  colour = '--ember-via',
  className,
  ...props
}: LiquidTextProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = Boolean(useReducedMotion());

  const build: StageBuild = async (view) => {
    const { kit, pointer, host, renderer } = view;
    await document.fonts?.ready;
    const style = getComputedStyle(host);
    const font = (size: number) => `${style.fontWeight} ${size}px ${style.fontFamily}`;
    const sheet = document.createElement('canvas');
    const pen = sheet.getContext('2d');
    if (!pen) throw new Error('No canvas');
    pen.font = font(100);
    const size = Math.min(420, (100 * 1880) / Math.max(1, pen.measureText(text).width));
    sheet.width = 2048;
    sheet.height = Math.ceil(size * 1.5);
    pen.font = font(size);
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillText(text, 1024, sheet.height / 2);
    const words = new kit.CanvasTexture(sheet);
    words.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const tall = (WIDE * sheet.height) / sheet.width;
    const scene = new kit.Scene();
    const camera = new kit.PerspectiveCamera(30, 1, 1, 80);
    const uniforms = {
      words: { value: words },
      spot: { value: new kit.Vector2(-WIDE, 0) },
      push: { value: 0 },
      reach: { value: Math.max(1.5, Math.min(2.6, tall * 0.9)) },
      ink: { value: new kit.Color() },
      warm: { value: new kit.Color() },
    };
    const mesh = new kit.Mesh(
      new kit.PlaneGeometry(WIDE, tall, 160, 48),
      new kit.ShaderMaterial({
        uniforms,
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        side: kit.DoubleSide,
      }),
    );
    if (tilt) mesh.rotation.set(-0.72, 0, 0.3);
    scene.add(mesh);
    mesh.updateMatrixWorld();
    const face = new kit.Plane().setFromNormalAndCoplanarPoint(
      new kit.Vector3(0, 0, 1).applyQuaternion(mesh.quaternion),
      mesh.position,
    );
    const ray = new kit.Raycaster();
    const point = new kit.Vector2();
    const hit = new kit.Vector3();

    return {
      scene,
      camera,
      resize(width, height) {
        camera.aspect = width / height;
        const half = Math.tan((camera.fov * Math.PI) / 360);
        const across = tilt ? WIDE * 1.04 : WIDE * 1.05;
        const up = tilt ? tall * 0.8 + WIDE * 0.32 : tall * 1.3;
        const away = Math.max(across / 2 / (half * camera.aspect), up / 2 / half);
        camera.position.set(0, 0, away + (tilt ? 1.6 : 1));
        camera.updateProjectionMatrix();
        camera.updateMatrixWorld();
      },
      paint() {
        uniforms.ink.value.copy(view.colour('--foreground'));
        uniforms.warm.value.copy(view.colour(colour));
      },
      frame(delta, elapsed) {
        if (view.still) {
          uniforms.push.value = 0;
          return false;
        }
        let x = Math.sin(elapsed * 0.55) * WIDE * 0.38;
        let y = Math.sin(elapsed * 0.9) * tall * 0.16;
        if (pointer.inside) {
          ray.setFromCamera(point.set(pointer.x, pointer.y), camera);
          if (ray.ray.intersectPlane(face, hit)) {
            mesh.worldToLocal(hit);
            x = hit.x;
            y = hit.y;
          }
        }
        const ease = 1 - Math.exp(-delta * (pointer.inside ? 9 : 2.5));
        const { spot, push } = uniforms;
        spot.value.x += (x - spot.value.x) * ease;
        spot.value.y += (y - spot.value.y) * ease;
        push.value += (1 - push.value) * (1 - Math.exp(-delta * 3));
        return true;
      },
    };
  };

  const { state } = useThreeStage(canvas, build, { still, version: `${text} ${tilt} ${colour}` });

  return (
    <div
      data-slot="liquid-text"
      data-state={state}
      {...props}
      className={cn(
        '@container relative flex h-80 w-full items-center justify-center overflow-hidden font-extrabold text-foreground',
        className,
      )}
    >
      <Comp
        className={cn(
          'text-balance text-center text-[clamp(2rem,14cqw,8rem)] leading-none tracking-tight',
          state === 'ready' && 'opacity-0',
        )}
      >
        {text}
      </Comp>
      <canvas ref={canvas} className="absolute inset-0 size-full" />
    </div>
  );
}
