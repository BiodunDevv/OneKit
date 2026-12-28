import { type ComponentRef, type ReactElement, type ReactNode, useEffect, useRef } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

type Props = ViewProps & { maskElement: ReactElement; children?: ReactNode };

const KEPT = [
  'display',
  'position',
  'top',
  'left',
  'right',
  'bottom',
  'width',
  'height',
  'box-sizing',
  'margin',
  'padding',
  'flex-direction',
  'flex-wrap',
  'flex-grow',
  'flex-shrink',
  'flex-basis',
  'align-items',
  'align-self',
  'justify-content',
  'gap',
  'overflow',
  'opacity',
  'transform',
  'transform-origin',
  'color',
  'background-color',
  'background-image',
  'border-radius',
  'font-family',
  'font-size',
  'font-style',
  'font-weight',
  'letter-spacing',
  'line-height',
  'text-align',
  'white-space',
  'filter',
];

/** The mask as a picture: the browser can cut with a picture, not with views. */
function picture(source: HTMLElement, width: number, height: number) {
  const copy = source.cloneNode(true) as HTMLElement;
  const from = [source, ...source.querySelectorAll<HTMLElement>('*')];
  const to = [copy, ...copy.querySelectorAll<HTMLElement>('*')];
  from.forEach((element, index) => {
    const style = getComputedStyle(element);
    const kept = KEPT.map((name) => `${name}:${style.getPropertyValue(name)}`).join(';');
    to[index]?.setAttribute('style', kept);
  });
  copy.style.opacity = '1';
  copy.style.position = 'relative';
  copy.style.top = '0';
  copy.style.left = '0';
  const markup = new XMLSerializer().serializeToString(copy);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject width="100%" height="100%">${markup}</foreignObject></svg>`;
}

/** The web has no masked view, so the content is cut with a CSS mask. */
export function MaskedView({ maskElement, children, style, ...props }: Props) {
  const mask = useRef<ComponentRef<typeof View>>(null);
  const content = useRef<ComponentRef<typeof View>>(null);

  useEffect(() => {
    let frame = 0;
    let last = '';
    const draw = () => {
      const source = mask.current as unknown as HTMLElement | null;
      const target = content.current as unknown as HTMLElement | null;
      const width = target?.offsetWidth ?? 0;
      const height = target?.offsetHeight ?? 0;
      if (source && target && width && height) {
        const next = picture(source, width, height);
        if (next !== last) {
          last = next;
          const url = `url("data:image/svg+xml,${encodeURIComponent(next)}")`;
          target.style.maskImage = url;
          target.style.maskRepeat = 'no-repeat';
          target.style.maskSize = '100% 100%';
        }
      }
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <View {...props} style={style}>
      <View ref={mask} style={[StyleSheet.absoluteFill, styles.hidden]} pointerEvents="none">
        {maskElement}
      </View>
      <View ref={content} style={styles.content}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hidden: { opacity: 0 },
  content: { flexGrow: 1, alignSelf: 'stretch' },
});
