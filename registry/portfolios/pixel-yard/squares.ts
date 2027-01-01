const noise = (x: number, y: number) => {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

export function edgeOf(wide: number, tall: number, side: 'start' | 'top') {
  let path = '';
  for (let y = 0; y < tall; y++)
    for (let x = 0; x < wide; x++) {
      const far = side === 'start' ? x / wide : y / tall;
      if (noise(x + 3, y + 7) > far * 1.15) path += `M${x} ${y}h1v1h-1z`;
    }
  return path;
}
