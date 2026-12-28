import { useEffect } from 'react';
import { Platform } from 'react-native';

/** Previews that are best watched moving along. */
const SWIPE = new Set([
  'blur-carousel',
  'cinematic-carousel',
  'circular-carousel',
  'material-carousel',
  'parallax-carousel',
  'tilt-carousel',
  'vertical-flow-carousel',
  'vertical-page-carousel',
  'scale-carousel',
  'arc-list',
  'circular-list',
  'ruler',
  'media-list',
  'parallax-header',
  'filling-stack',
]);

/** Surfaces that answer a tap where it lands. */
const TAP = new Set(['skia-ripple']);

const PRESSABLE =
  'button,[role="button"],[role="switch"],[role="checkbox"],[role="radio"],[role="tab"],[tabindex="0"]';

/** Inside the screen and large enough to be a control. */
function seen(element: HTMLElement) {
  const box = element.getBoundingClientRect();
  return box.width > 8 && box.height > 8 && box.bottom > 0 && box.top < innerHeight;
}

/** The scrolling box with the most to show. */
function scroller() {
  const boxes = [...document.querySelectorAll<HTMLElement>('div')].filter((box) => {
    const style = getComputedStyle(box);
    const along = /auto|scroll/.test(style.overflowX) && box.scrollWidth > box.clientWidth + 20;
    const down = /auto|scroll/.test(style.overflowY) && box.scrollHeight > box.clientHeight + 40;
    return along || down;
  });
  return boxes.sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
}

/** Lets a made-up pointer be followed like a real one. */
function allowDrags() {
  for (const name of ['setPointerCapture', 'releasePointerCapture'] as const) {
    const real = Element.prototype[name];
    Element.prototype[name] = function (id: number) {
      try {
        real.call(this, id);
      } catch {}
    };
  }
}

/** Taps a spot inside an element, a different one each time. */
function tap(element: HTMLElement, turn: number) {
  const box = element.getBoundingClientRect();
  const clientX = box.x + box.width * (turn % 2 ? 0.7 : 0.35);
  const clientY = box.y + box.height * (turn % 2 ? 0.65 : 0.4);
  const hit = document.elementFromPoint(clientX, clientY) ?? element;
  for (const [type, buttons] of [
    ['pointerdown', 1],
    ['pointerup', 0],
  ] as const) {
    hit.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: 1,
        pointerType: 'mouse',
        isPrimary: true,
        buttons,
        clientX,
        clientY,
      }),
    );
  }
}

/** Drags across an element, one way and then the other. */
function drag(element: HTMLElement, way: number) {
  const box = element.getBoundingClientRect();
  const y = box.y + box.height / 2;
  const at = (part: number) => box.x + box.width * (way > 0 ? part : 1 - part);
  const hit = document.elementFromPoint(at(0.3), y) ?? element;
  const send = (type: string, x: number, buttons: number) =>
    hit.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        pointerId: 1,
        pointerType: 'mouse',
        isPrimary: true,
        buttons,
        clientX: x,
        clientY: y,
      }),
    );
  send('pointerdown', at(0.3), 1);
  let step = 0;
  const timer = setInterval(() => {
    step++;
    send('pointermove', at(0.3 + step * 0.04), 1);
    if (step < 14) return;
    clearInterval(timer);
    send('pointerup', at(0.86), 0);
  }, 40);
}

/** Puts text in a field the way typing does, without taking the focus. */
function write(field: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const owner = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement : HTMLInputElement;
  Object.getOwnPropertyDescriptor(owner.prototype, 'value')?.set?.call(field, value);
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

function sample(field: HTMLInputElement | HTMLTextAreaElement) {
  const digits = field.inputMode === 'numeric' || field.type === 'tel';
  const text = digits ? '123456' : 'Harbour view';
  return field.maxLength > 0 ? text.slice(0, field.maxLength) : text;
}

/** Plays the web preview until someone takes over. A phone never runs this. */
export function useAutoplay(slug: string) {
  useEffect(() => {
    if (Platform.OS !== 'web' || !slug) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let paused = false;
    let taken = false;
    let timer: ReturnType<typeof setTimeout>;
    let way = 1;
    let turn = 0;
    let field = 0;
    let held = 0;
    let pull = 1;
    allowDrags();

    function move() {
      const box = scroller();
      if (!box) return false;
      const down = box.scrollHeight - box.clientHeight > box.scrollWidth - box.clientWidth;
      const at = down ? box.scrollTop : box.scrollLeft;
      const end = down ? box.scrollHeight - box.clientHeight : box.scrollWidth - box.clientWidth;
      if (at >= end - 4) way = -1;
      if (at <= 4) way = 1;
      const step = (down ? box.clientHeight : box.clientWidth) * 0.6 * way;
      box.scrollBy({ left: down ? 0 : step, top: down ? step : 0, behavior: 'smooth' });
      return true;
    }

    /** One action, and how long to watch it. */
    function act() {
      if (SWIPE.has(slug)) {
        move();
        return 2400;
      }
      const fields = [
        ...document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input,textarea'),
      ].filter(
        (item) => !item.readOnly && !item.disabled && item.getBoundingClientRect().width > 0,
      );
      const target = fields[field % Math.max(1, fields.length)];
      if (target) {
        const text = sample(target);
        if (held === 0 && target.value.length < text.length) {
          write(target, text.slice(0, target.value.length + 1));
          return 220;
        }
        if (held++ < 1) return 1600;
        write(target, '');
        held = 0;
        field++;
        return 700;
      }
      const controls = [...document.querySelectorAll<HTMLElement>(PRESSABLE)].filter(
        (item) => seen(item) && item.getAttribute('aria-disabled') !== 'true',
      );
      // Gesture areas are marked by the touch action they claim.
      const areas = [...document.querySelectorAll<HTMLElement>('[style*="touch-action"]')].filter(
        seen,
      );
      if (TAP.has(slug) && areas[0]) {
        tap(areas[0], turn++);
        return 1800;
      }
      const steps = [
        ...areas.slice(0, 3).map((area) => () => {
          pull = -pull;
          drag(area, pull);
        }),
        ...controls.slice(0, 6).map((control) => () => control.click()),
      ];
      // Play each in turn, then look further down.
      if (turn < steps.length) {
        steps[turn++]?.();
        return 1500;
      }
      turn = 0;
      if (!move()) steps[turn++]?.();
      return 1500;
    }

    function play(wait: number) {
      timer = setTimeout(() => play(paused || taken ? 500 : act()), wait);
    }
    play(1200);

    const stop = (event: Event) => {
      if (event.isTrusted) taken = true;
    };
    // The page around the phone has its own pause button.
    const told = (event: MessageEvent) => {
      if (event.origin !== location.origin) return;
      if (event.data === 'onekit:pause') paused = true;
      if (event.data === 'onekit:play') {
        paused = false;
        taken = false;
      }
    };
    addEventListener('pointerdown', stop, true);
    addEventListener('keydown', stop, true);
    addEventListener('wheel', stop, true);
    addEventListener('message', told);
    return () => {
      clearTimeout(timer);
      removeEventListener('pointerdown', stop, true);
      removeEventListener('keydown', stop, true);
      removeEventListener('wheel', stop, true);
      removeEventListener('message', told);
    };
  }, [slug]);
}
