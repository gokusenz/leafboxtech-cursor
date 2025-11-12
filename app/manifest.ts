import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'LeafBox Technologies',
    short_name: 'LeafBox',
    description: 'Flexible and reliable digital solutions for your business',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#222222',
    // Icons removed - add icon files to public/ folder if needed
    // icons: [
    //   {
    //     src: '/icon-192.png',
    //     sizes: '192x192',
    //     type: 'image/png',
    //   },
    //   {
    //     src: '/icon-512.png',
    //     sizes: '512x512',
    //     type: 'image/png',
    //   },
    // ],
  };
}

