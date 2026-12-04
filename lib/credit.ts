/* The trained credit default network, run in the browser. Batch norm is already folded into the weights. */
type Layer = { w: Float32Array; b: Float32Array | null; n: number; m: number };
export type Model = { mean: Float32Array; scale: Float32Array; l: Layer[] };

// [outputs, inputs, has bias]
const shape: [number, number, boolean][] = [
  [82, 39, true], [82, 82, true], [82, 82, true],
  [41, 82, true], [41, 41, true], [41, 82, false],
  [20, 41, true], [20, 20, true], [20, 41, false],
  [32, 20, true], [2, 32, true],
];

export function read(buf: ArrayBuffer): Model {
  const a = new Float32Array(buf);
  let i = 0;
  const take = (n: number) => a.subarray(i, (i += n));
  const mean = take(39), scale = take(39);
  return { mean, scale, l: shape.map(([n, m, bias]) => ({ n, m, w: take(n * m), b: bias ? take(n) : null })) };
}

const erf = (x: number) => {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x < 0 ? -y : y;
};
const gelu = (v: number[]) => v.map((x) => 0.5 * x * (1 + erf(x / Math.SQRT2)));
const run = ({ w, b, n, m }: Layer, x: number[]) =>
  Array.from({ length: n }, (_, i) => {
    let s = b ? b[i] : 0;
    for (let j = 0; j < m; j++) s += w[i * m + j] * x[j];
    return s;
  });
const add = (a: number[], b: number[]) => a.map((v, i) => v + b[i]);

/* Everything that isn't a slider on the page is set to the typical customer in the data. */
export function risk(model: Model, late: number, limit: number, pay: number, bill = 40000) {
  const delays = [0, 1, 2, 3, 4, 5].map((k) => Math.max(late - k, 0));
  const six = (v: number) => Array(6).fill(v) as number[];
  const use = bill / limit, cover = pay / bill;
  const raw = [limit, 34, ...delays, ...six(bill), ...six(pay), use, late * use, cover, 0, cover, cover, cover, delays.reduce((a, b) => a + b, 0), 0, late, 0, 1, 0, 1, 0, 0, 0, 1, 0];
  const { mean, scale, l } = model;
  let x = gelu(run(l[0], raw.map((v, i) => (v - mean[i]) / scale[i])));
  const block = (x: number[], a: Layer, b: Layer, skip?: Layer) => gelu(add(run(b, gelu(run(a, x))), skip ? run(skip, x) : x));
  x = block(x, l[1], l[2]);
  x = block(x, l[3], l[4], l[5]);
  x = block(x, l[6], l[7], l[8]);
  const [no, yes] = run(l[10], gelu(run(l[9], x)));
  return 1 / (1 + Math.exp(no - yes));
}
