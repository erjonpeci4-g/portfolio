import type { NextConfig } from 'next';

// Short links to share, such as erjon.me/kosovo-tenders.
const links = ['kosovo-tenders', 'meeting-to-tickets', 'contract-reader', 'front-desk', 'support-desk', 'ask-your-shop', 'albanian-subtitles', 'coal-and-smog', 'border-wait', 'import-gap', 'eu-buyers', 'same-product', 'fast-physics', 'battery-life', 'material-finder', 'circuit-builder', 'part-maker', 'chip-exam', 'home-energy-patterns', 'scene-classifier', 'credit-default-model', 'retail-recommender'];
const config: NextConfig = {
  poweredByHeader: false,
  redirects: async () => links.map((name) => ({ source: `/${name}`, destination: `/projects#${name}`, permanent: false })),
};
export default config;
