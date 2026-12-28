// Hardware colours for the device frames. They do not follow the theme.

export const titanium = {
  rim: [
    [0, '#c9c5bd'],
    [0.02, '#8b8780'],
    [0.055, '#efece6'],
    [0.15, '#a8a49c'],
    [0.5, '#8f8b83'],
    [0.88, '#aeaaa2'],
    [0.95, '#e6e3dc'],
    [0.985, '#7d7972'],
    [1, '#b9b5ad'],
  ],
  key: [
    [0, '#d6d2ca'],
    [0.4, '#a5a199'],
    [1, '#66635d'],
  ],
  keyEdge: '#6d6a64',
  rimEdge: '#77736c',
  antenna: '#6b6861',
  bezel: '#050506',
  bezelEdge: '#2c2b29',
  speaker: '#1c1c1e',
  island: '#000',
  lens: '#0b0c13',
  iris: '#121a2e',
  glint: '#41517c',
} as const;
