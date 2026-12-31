export function token(element: Element, name: string) {
  const style = getComputedStyle(element);
  return style.getPropertyValue(name).trim() || style.color;
}

let swatch: CanvasRenderingContext2D | null = null;

export function tokenRgb(element: Element, name: string): [number, number, number] {
  swatch ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext(
    '2d',
    { willReadFrequently: true },
  );
  if (!swatch) return [0.5, 0.5, 0.5];
  swatch.clearRect(0, 0, 1, 1);
  swatch.fillStyle = token(element, name);
  swatch.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = swatch.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

const themeAttributes = [
  'class',
  'style',
  'data-theme',
  'data-mode',
  'data-style',
  'data-preset',
  'data-surface',
];

export function watchTheme(element: Element, changed: () => void) {
  const observer = new MutationObserver(changed);
  for (let node: Element | null = element; node; node = node.parentElement) {
    observer.observe(node, { attributeFilter: themeAttributes });
  }
  return () => observer.disconnect();
}
