/* Runs the trained photo model in the visitor's browser. The photo is never uploaded. */
import type { InferenceSession } from 'onnxruntime-web/wasm';

const order = ['Buildings', 'Forest', 'Glacier', 'Mountain', 'Sea', 'Street'];
let ready: Promise<InferenceSession> | null = null;

async function load() {
  const ort = await import('onnxruntime-web/wasm');
  ort.env.wasm.numThreads = 1;
  return ort.InferenceSession.create('/model/scenes.onnx', { executionProviders: ['wasm'] });
}

function draw(from: CanvasImageSource, x: number, y: number, side: number, size: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const c = canvas.getContext('2d', { willReadFrequently: true })!;
  c.imageSmoothingQuality = 'high';
  c.drawImage(from, x, y, side, side, 0, 0, size, size);
  return canvas;
}

export async function look(photo: Blob): Promise<Record<string, number>> {
  ready ??= load().catch((e) => { ready = null; throw e; });
  const [{ Tensor }, session, img] = await Promise.all([import('onnxruntime-web/wasm'), ready, createImageBitmap(photo)]);
  // The training photos were 150 pixels wide and enlarged to 224, so a new photo gets the same treatment.
  let side = Math.min(img.width, img.height);
  let pic: CanvasImageSource = img, x = (img.width - side) / 2, y = (img.height - side) / 2;
  while (side > 300) { const next = Math.max(150, Math.round(side / 2)); pic = draw(pic, x, y, side, next); side = next; x = y = 0; }
  const small = draw(pic, x, y, side, 150);
  const { data } = draw(small, 0, 0, 150, 224).getContext('2d')!.getImageData(0, 0, 224, 224);
  const n = 224 * 224, input = new Float32Array(n * 3);
  const mean = [0.485, 0.456, 0.406], std = [0.229, 0.224, 0.225];
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) input[k * n + i] = (data[i * 4 + k] / 255 - mean[k]) / std[k];
  const out = Object.values(await session.run({ x: new Tensor('float32', input, [1, 3, 224, 224]) }))[0].data as Float32Array;
  const top = Math.max(...out), e = Array.from(out, (v) => Math.exp(v - top)), all = e.reduce((a, b) => a + b, 0);
  return Object.fromEntries(order.map((name, i) => [name, e[i] / all]));
}
