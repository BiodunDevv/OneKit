'use client';

import { HeroCopy, type HeroProps, heroFrame } from '@/registry/lib/hero-copy';
import { ShaderPanel } from '@/registry/lib/shader-panel';
import { cn } from '@/registry/lib/utils';

export interface HeatmapHeroProps extends HeroProps {
  mark?: string;
  heat?: number;
  speed?: number;
  tones?: readonly string[];
}

const scene = `
vec4 paint(vec2 uv){
 float wide=size.x/size.y;
 vec2 drift=vec2(noise(uv*vec2(4.,3.)+vec2(0.,-time*.14)),noise(uv*vec2(4.,3.)+vec2(7.,-time*.17)))-.5;
 vec3 m=texture2D(mark,uv).rgb;
 vec2 soft=texture2D(mark,uv+drift*.02).gb;
 vec2 p=(uv*2.-1.)*vec2(wide,1.);
 float touch=0.;
 for(int i=0;i<14;i++){
  vec4 t=trail[i];
  if(t.w<.5||t.z>5.)continue;
  float d=length(p-t.xy*vec2(wide,1.));
  touch+=exp(-d*d/(.10+t.z*.05))*exp(-t.z*.9)*(1.-smoothstep(3.6,5.,t.z));
 }
 touch=1.-exp(-touch*.8);
 float wave=noise(vec2(uv.x*2.6-time*.10,uv.y*1.5-time*.16));
 float core=smoothstep(.34,.86,soft.x);
 float heat=clamp((.02+.62*core+.75*(wave-.42))*values.x+touch*.65,0.,1.);
 vec3 body=mix(tones[2],tones[3],smoothstep(0.,.22,heat));
 body=mix(body,tones[4],smoothstep(.16,.5,heat));
 body=mix(body,vec3(1.),smoothstep(.42,1.,heat)*.86);
 float word=smoothstep(.36,.64,m.r);
 float halo=(soft.x*.62+soft.y*.55)*(.8+.35*wave)*min(1.3,.55+.45*values.x);
 halo*=1.+touch*.7;
 halo=1.-exp(-halo*1.5);
 vec2 rim=smoothstep(vec2(0.),vec2(.1,.2),uv)*smoothstep(vec2(0.),vec2(.1,.2),1.-uv);
 halo*=rim.x*rim.y;
 vec3 air=mix(tones[0],tones[1],soft.x);
 float dust=(hash(gl_FragCoord.xy)-.5)*(1.5/255.);
 return vec4(mix(air,body,word)+dust,clamp(max(word,halo*.62)+dust*step(.002,halo),0.,1.));
}`;

const channels = [
  ['red', 0.012],
  ['lime', 0.09],
  ['blue', 0.24],
] as const;

function draw(mark: string) {
  return (context: CanvasRenderingContext2D, width: number, height: number, font: string) => {
    const letters = document.createElement('canvas');
    letters.width = width;
    letters.height = height;
    const pen = letters.getContext('2d');
    if (!pen) return;
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillStyle = 'white';
    let size = height * 0.86;
    pen.font = `800 ${size}px ${font}`;
    const wide = pen.measureText(mark).width;
    if (wide > width * 0.9) size *= (width * 0.9) / wide;
    pen.font = `800 ${size}px ${font}`;
    const box = pen.measureText(mark);
    const shift = (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2;
    pen.fillText(mark, width / 2, height / 2 + shift);
    context.globalCompositeOperation = 'lighter';
    channels.forEach(([colour, blur]) => {
      const tint = document.createElement('canvas');
      tint.width = width;
      tint.height = height;
      const brush = tint.getContext('2d');
      if (!brush) return;
      brush.filter = `blur(${Math.max(1, size * blur)}px)`;
      brush.drawImage(letters, 0, 0);
      brush.filter = 'none';
      brush.globalCompositeOperation = 'source-in';
      brush.fillStyle = colour;
      brush.fillRect(0, 0, width, height);
      context.drawImage(tint, 0, 0);
    });
    context.globalCompositeOperation = 'source-over';
  };
}

export function HeatmapHero({
  title,
  text,
  children,
  mark = 'warm',
  heat = 1,
  speed = 1,
  tones = ['--ember-via', '--ember-via', '--ember-from', '--ember-via', '--ember-to'],
  className,
}: HeatmapHeroProps) {
  return (
    <section
      data-slot="heatmap-hero"
      className={cn(heroFrame, 'flex min-h-[36rem] flex-col justify-between', className)}
    >
      <div className="@container/copy grid gap-6 px-6 pt-10 @3xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] @3xl:items-end @3xl:px-12 @3xl:pt-14 @5xl:px-16">
        <HeroCopy title={title} />
        <HeroCopy text={text} className="@3xl:pb-2">
          {children}
        </HeroCopy>
      </div>
      <ShaderPanel
        fragment={scene}
        tones={tones}
        values={[heat]}
        speed={speed}
        draw={draw(mark)}
        drawKey={mark}
        className="h-[clamp(13rem,34cqw,27rem)] w-full"
      />
    </section>
  );
}
