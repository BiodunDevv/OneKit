'use client';

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { type ComponentPropsWithRef, type ReactNode, type RefObject, useRef } from 'react';
import type { Texture } from 'three';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';

export interface ScrollDissolvePicture {
  src: string;
  alt: string;
}

export interface ScrollDissolveProps extends ComponentPropsWithRef<'div'> {
  front: ScrollDissolvePicture;
  back: ScrollDissolvePicture;
  container?: RefObject<HTMLElement | null>;
  length?: number;
  colour?: string;
  children?: ReactNode;
}

const vertex = `
varying vec2 at;
void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`;

const fragment = `
uniform sampler2D front;
uniform sampler2D back;
uniform vec2 frontFit;
uniform vec2 backFit;
uniform vec2 size;
uniform float amount;
uniform vec3 glow;
varying vec2 at;
float hash(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
 h+=dot(h,h.yzx+33.33);
 return fract((h.x+h.y)*h.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float grey(vec3 c){return dot(c,vec3(.299,.587,.114));}
float lines(sampler2D map,vec2 uv,vec2 step){
 float a=grey(texture2D(map,uv+step*vec2(-1,-1)).rgb),b=grey(texture2D(map,uv+step*vec2(0,-1)).rgb),c=grey(texture2D(map,uv+step*vec2(1,-1)).rgb);
 float d=grey(texture2D(map,uv+step*vec2(-1,0)).rgb),e=grey(texture2D(map,uv+step*vec2(1,0)).rgb);
 float f=grey(texture2D(map,uv+step*vec2(-1,1)).rgb),g=grey(texture2D(map,uv+step*vec2(0,1)).rgb),h=grey(texture2D(map,uv+step*vec2(1,1)).rgb);
 float x=c+2.*e+h-a-2.*d-f,y=f+2.*g+h-a-2.*b-c;
 return smoothstep(.3,1.5,pow(sqrt(x*x+y*y),.8)*1.7);
}
void main(){
 vec2 blocks=floor(at*size/6.);
 vec2 p=(at-.5)*vec2(size.x/size.y,1.);
 float wide=length(vec2(size.x/size.y,1.)*.5);
 float turn=atan(p.y,p.x);
 float rough=hash(blocks)*.13+noise(vec2(cos(turn),sin(turn))*3.4+4.)*.17;
 float far=(length(p)+rough)/wide;
 float gate=amount*1.42;
 float on=amount<=0.?1.:smoothstep(gate-.03,gate,far);
 vec3 c=vec3(0.);
 if(on<1.){
  float bloom=min(1.,amount*1.1);
  vec2 uv=(at-.5)*backFit+.5;
  vec3 b=texture2D(back,uv).rgb;
  b=mix(b,vec3(grey(b)),1.-bloom)*bloom;
  if(bloom<1.)b+=glow*lines(back,uv,backFit/size)*1.2*(1.-bloom);
  c=b;
 }
 if(on>0.){
  float fade=min(1.,amount/.4);
  vec2 uv=(at-.5)*frontFit+.5;
  vec3 f=texture2D(front,uv).rgb;
  f=mix(f,vec3(grey(f)),fade)*(1.-fade);
  if(amount>0.)f+=glow*lines(front,uv,frontFit/size)*amount*(1.+fade*3.)*(1.-amount);
  float rim=smoothstep(gate+.17,gate,far)*smoothstep(0.,.03,amount);
  f+=glow*hash(floor(at*size/4.)+3.)*rim*1.5*(1.-amount);
  c=mix(c,f,on);
 }
 gl_FragColor=vec4(min(c,1.),1.);
}`;

export function ScrollDissolve({
  front,
  back,
  container,
  length = 3,
  colour = 'white',
  className,
  children,
  ...props
}: ScrollDissolveProps) {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: track,
    container,
    offset: ['start start', 'end end'],
  });
  const fade = useTransform(scrollYProgress, [0.3, 0.7], [1, 0]);

  const build: StageBuild = async (view) => {
    const { kit, renderer } = view;
    const load = async (src: string) => {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.src = src;
      await image.decode();
      const texture = new kit.Texture(image);
      texture.generateMipmaps = false;
      texture.minFilter = kit.LinearFilter;
      texture.needsUpdate = true;
      renderer.initTexture(texture);
      return texture;
    };
    const [first, second] = await Promise.all([load(front.src), load(back.src)]);
    const scene = new kit.Scene();
    const camera = new kit.Camera();
    const uniforms = {
      front: { value: first },
      back: { value: second },
      frontFit: { value: new kit.Vector2() },
      backFit: { value: new kit.Vector2() },
      size: { value: new kit.Vector2(1, 1) },
      amount: { value: 0 },
      glow: { value: new kit.Color() },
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
    scene.add(mesh);
    const fit = (texture: Texture, into: { set: (x: number, y: number) => unknown }) => {
      const image = texture.image as HTMLImageElement;
      const shape = image.naturalWidth / image.naturalHeight;
      const ratio = uniforms.size.value.x / uniforms.size.value.y;
      into.set(Math.min(1, ratio / shape), Math.min(1, shape / ratio));
    };
    let now = scrollYProgress.get();

    return {
      scene,
      camera,
      resize(width, height) {
        uniforms.size.value.set(width, height);
        fit(first, uniforms.frontFit.value);
        fit(second, uniforms.backFit.value);
      },
      paint() {
        uniforms.glow.value.copy(view.colour(colour)).convertLinearToSRGB();
      },
      frame(delta) {
        const goal = scrollYProgress.get();
        now += (goal - now) * (1 - Math.exp(-delta * 16));
        if (Math.abs(goal - now) < 0.0006) now = goal;
        uniforms.amount.value = now;
        return now !== goal;
      },
    };
  };

  const { state, wake } = useThreeStage(canvas, build, {
    still,
    version: `${front.src} ${back.src} ${colour}`,
  });
  useMotionValueEvent(scrollYProgress, 'change', wake);

  return (
    <div
      ref={track}
      data-slot="scroll-dissolve"
      data-state={state}
      {...props}
      className={cn('relative w-full', className)}
      style={{
        height: `${Math.max(1.2, length) * 100}${container ? '%' : 'svh'}`,
        ...props.style,
      }}
    >
      <div
        className={cn(
          'sticky top-0 w-full overflow-hidden bg-background',
          container ? '' : 'h-svh',
        )}
        style={container ? { height: `${100 / Math.max(1.2, length)}%` } : undefined}
      >
        {/* biome-ignore lint/performance/noImgElement: The kit works without Next.js. */}
        <img src={back.src} alt={back.alt} className="absolute inset-0 size-full object-cover" />
        <motion.img
          src={front.src}
          alt={front.alt}
          style={{ opacity: fade }}
          className="absolute inset-0 size-full object-cover"
        />
        <canvas
          ref={canvas}
          className={cn(
            'pointer-events-none absolute inset-0 size-full',
            (still || state !== 'ready') && 'opacity-0',
          )}
        />
        {children ? <div className="relative size-full">{children}</div> : null}
      </div>
    </div>
  );
}
