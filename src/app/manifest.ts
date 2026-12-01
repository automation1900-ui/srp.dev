import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SRP.dev',
    short_name: 'SRP.dev',
    description:
      'SRP.dev (SRP Developer / SrpShourov) — Creative Full-Stack Web Development, 3D WebGL & Custom Digital Solutions.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      {
        src: '/favicon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/favicon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        src: '/favicon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/Srplogo.png',
        sizes: '1254x1254',
        type: 'image/png',
      },
    ],
  };
}
