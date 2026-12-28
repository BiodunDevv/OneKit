const fs = require('node:fs');
const path = require('node:path');

const skia = path.dirname(require.resolve('@shopify/react-native-skia/package.json'));
const from = require.resolve('canvaskit-wasm/bin/full/canvaskit.wasm', { paths: [skia] });
fs.mkdirSync(path.join(__dirname, 'public'), { recursive: true });
fs.copyFileSync(from, path.join(__dirname, 'public/canvaskit.wasm'));
