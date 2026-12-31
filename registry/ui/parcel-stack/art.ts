import {
  CanvasTexture,
  Color,
  MeshStandardMaterial,
  PlaneGeometry,
  ShaderMaterial,
  SRGBColorSpace,
} from 'three';
import { inkOn, type ParcelBox, paperOn } from './config';

const SIZE = 384;

function grain(ctx: CanvasRenderingContext2D, carton: string, color: readonly number[]) {
  const img = ctx.createImageData(SIZE, SIZE);
  let seed = 193;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      seed = (seed * 16_807) % 2_147_483_647;
      const i = (y * SIZE + x) * 4;
      const noise = ((seed % 137) / 137 - 0.5) * 23;
      const edge = Math.min(x, y, SIZE - x, SIZE - y);
      const shade = Math.min(edge, 6) - 6 + 4 * Math.sin(x / 92);
      for (let c = 0; c < 3; c++) {
        img.data[i + c] = color[c]! + noise + shade;
      }
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  ctx.lineWidth = 0.6;
  for (let i = 0; i < 460; i++) {
    seed = (seed * 16_807) % 2_147_483_647;
    const x = seed % SIZE;
    const y = Math.floor(seed / SIZE) % SIZE;
    ctx.globalAlpha = i % 2 ? 0.12 : 0.17;
    ctx.strokeStyle = i % 2 ? inkOn(carton) : paperOn(carton);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 2 + (i % 6), y + 0.5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function tape(ctx: CanvasRenderingContext2D, carton: string, top: number, height: number) {
  ctx.fillStyle = paperOn(carton);
  ctx.globalAlpha = 0.2;
  ctx.fillRect(151, top, 82, height);
  ctx.globalAlpha = 0.28;
  ctx.fillRect(151, top, 2, height);
  ctx.fillRect(232, top, 1, height);
  ctx.globalAlpha = 1;
}

function waybill(ctx: CanvasRenderingContext2D, carton: string, box: ParcelBox, index: number) {
  ctx.fillStyle = inkOn(carton);
  ctx.globalAlpha = 0.32;
  ctx.fillRect(250, 53, 102, 132);
  ctx.globalAlpha = 1;
  ctx.fillStyle = paperOn(carton);
  ctx.fillRect(248, 50, 102, 132);
  ctx.fillStyle = inkOn(carton);
  let x = 256;
  while (x < 338) {
    const w = 1 + ((x * 41 + index * 19) % 7);
    ctx.fillRect(x, 58, w, 22);
    x += w + 3;
  }
  ctx.font = '10px monospace';
  ctx.fillText(box.label ?? 'ONEKIT POST', 256, 95, 85);
  ctx.font = 'bold 27px monospace';
  ctx.fillText(box.code ?? 'LOS', 256, 131, 85);
  ctx.font = '10px monospace';
  ctx.fillText(`REF 000${index + 3}`, 256, 168);
  ctx.fillStyle = paperOn(carton);
  ctx.strokeStyle = paperOn(carton);
  ctx.lineWidth = 3;
  for (const pos of [296, 316]) {
    ctx.beginPath();
    ctx.moveTo(pos, 273);
    ctx.lineTo(pos, 247);
    ctx.lineTo(pos - 6, 254);
    ctx.moveTo(pos, 247);
    ctx.lineTo(pos + 6, 254);
    ctx.stroke();
  }
  ctx.font = 'bold 17px monospace';
  ctx.fillText('ONEKIT', 249, 315);
  ctx.font = '11px monospace';
  ctx.fillText('PARCEL CO', 249, 334);
}

function print(
  carton: string,
  color: readonly number[],
  style: 'cap' | 'plain' | 'label',
  box: ParcelBox = {},
  index = 0,
) {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Parcel artwork needs Canvas 2D');
  }
  grain(ctx, carton, color);
  if (style === 'cap') {
    ctx.fillStyle = inkOn(carton);
    ctx.fillRect(190, 0, 3, SIZE);
    tape(ctx, carton, 0, SIZE);
  } else {
    tape(ctx, carton, 0, 46);
    tape(ctx, carton, SIZE - 29, 29);
    if (style === 'label') {
      waybill(ctx, carton, box, index);
    }
  }
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return new MeshStandardMaterial({
    map,
    roughness: style === 'cap' ? 0.82 : 0.94,
  });
}

const vertex = `
varying vec2 uvOnSticker;
varying vec3 viewNormal;
varying vec3 viewRay;
void main(){
  uvOnSticker=uv;
  vec4 view=modelViewMatrix*vec4(position,1.);
  viewNormal=normalize(normalMatrix*normal);
  viewRay=normalize(-view.xyz);
  gl_Position=projectionMatrix*view;
}`;

const fragment = `
uniform vec3 tint;
varying vec2 uvOnSticker;
varying vec3 viewNormal;
varying vec3 viewRay;
float lineSegment(vec2 p,vec2 a,vec2 b){
  vec2 ab=b-a;return length(p-a-ab*clamp(dot(p-a,ab)/dot(ab,ab),0.,1.));
}
void main(){
  vec2 uv=uvOnSticker;
  vec2 p=abs(uv-.5)-vec2(.41,.29);
  float sdf=length(max(p,0.))+min(max(p.x,p.y),0.)-.074;
  if(sdf>0.)discard;
  float angle=1.-clamp(dot(normalize(viewNormal),normalize(viewRay)),0.,1.);
  float phase=uv.x*1.07+uv.y*.19+angle*1.75;
  vec3 foil=mix(tint,vec3(1.),.45+.4*cos(6.28318*phase));
  float rays=.18*pow(.5+.5*cos((uv.x*.46+uv.y)*21.+angle*18.),6.);
  foil=mix(foil,vec3(1.),rays+.15);
  float border=1.-smoothstep(.004,.012,abs(sdf+.021));
  vec2 a=(uv-vec2(.27,.5))*vec2(2.5,1.);
  vec2 b=(uv-vec2(.69,.5))*vec2(2.5,1.);
  float printInk=min(abs(length(a)-.207),abs(length(b)-.207));
  printInk=min(printInk,lineSegment(a,vec2(-.105,-.095),vec2(.115,.12)));
  printInk=min(printInk,lineSegment(b,vec2(-.11,0.),vec2(.11,0.)));
  printInk=min(printInk,lineSegment(b,vec2(0.,-.13),vec2(0.,.13)));
  foil=mix(foil,tint*.12,max(border*.75,1.-smoothstep(.018,.035,printInk)));
  gl_FragColor=vec4(foil,1.);
  #include <colorspace_fragment>
}`;

function paperSticker(carton: string, text: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 124;
  canvas.height = 54;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Parcel sticker needs Canvas 2D');
  }
  ctx.beginPath();
  ctx.roundRect(2, 4, 120, 46, 10);
  ctx.fillStyle = paperOn(carton);
  ctx.fill();
  ctx.strokeStyle = inkOn(carton);
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = inkOn(carton);
  ctx.font = 'bold 21px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 62, 28, 102);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  return new MeshStandardMaterial({
    alphaTest: 0.15,
    alphaToCoverage: true,
    map,
    roughness: 0.7,
  });
}

export function parcelArt(cartonColor: string) {
  const color = new Color(cartonColor)
    .convertLinearToSRGB()
    .toArray()
    .map((channel) => channel * 255);
  const cap = print(cartonColor, color, 'cap');
  const plain = print(cartonColor, color, 'plain');
  const labels = new Map<string, MeshStandardMaterial>();
  const stickers = new Map<string, MeshStandardMaterial>();
  const foil = new ShaderMaterial({
    fragmentShader: fragment,
    uniforms: { tint: { value: new Color(cartonColor) } },
    vertexShader: vertex,
  });
  const foilGeometry = new PlaneGeometry(0.31, 0.135);
  return {
    cap,
    dispose: () => {
      for (const item of [cap, plain, ...labels.values(), ...stickers.values()]) {
        item.map?.dispose();
        item.dispose();
      }
      foil.dispose();
      foilGeometry.dispose();
    },
    foilGeometry,
    label(box: ParcelBox, index: number) {
      const key = JSON.stringify([box.label, box.code, index % 4]);
      let label = labels.get(key);
      if (!label) {
        label = print(cartonColor, color, 'label', box, index % 4);
        labels.set(key, label);
      }
      return label;
    },
    plain,
    sticker(sticker: Exclude<ParcelBox['sticker'], 'none'>) {
      if (typeof sticker !== 'object') {
        return foil;
      }
      let material = stickers.get(sticker.text);
      if (!material) {
        material = paperSticker(cartonColor, sticker.text);
        stickers.set(sticker.text, material);
      }
      return material;
    },
  };
}
