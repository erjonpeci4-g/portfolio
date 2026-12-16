import type { NextConfig } from 'next';

// Short links to share: erjon.me/kosovo-tenders and erjon.me/meeting-to-tickets.
const links = ['kosovo-tenders', 'meeting-to-tickets'];
const config: NextConfig = {
  poweredByHeader: false,
  redirects: async () => links.map((name) => ({ source: `/${name}`, destination: `/projects#${name}`, permanent: false })),
};
export default config;
