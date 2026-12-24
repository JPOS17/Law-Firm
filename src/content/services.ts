import type { Photo } from '@/components/FramedImage'

export type Service = {
  // Used as the anchor on the services page, so the home page can link straight to it
  slug: string
  title: string
  description: string
  // Optional: without one, a placeholder shows. To add it, save the file in src/assets,
  // import it at the top of this file, and set image: { src: yourImport, alt: '...' }.
  image?: Photo
}

// Placeholder areas of practice. Replace them with the firm's real list.
export const services: Service[] = [
  // TODO: placeholder practice area, replace with real text
  {
    slug: 'area-de-practica-1',
    title: 'Área de práctica de ejemplo 1',
    description: 'Texto de marcador de posición para describir brevemente esta área de práctica.',
  },
  // TODO: placeholder practice area, replace with real text
  {
    slug: 'area-de-practica-2',
    title: 'Área de práctica de ejemplo 2',
    description: 'Texto de marcador de posición para describir brevemente esta área de práctica.',
  },
  // TODO: placeholder practice area, replace with real text
  {
    slug: 'area-de-practica-3',
    title: 'Área de práctica de ejemplo 3',
    description: 'Texto de marcador de posición para describir brevemente esta área de práctica.',
  },
  // TODO: placeholder practice area, replace with real text
  {
    slug: 'area-de-practica-4',
    title: 'Área de práctica de ejemplo 4',
    description: 'Texto de marcador de posición para describir brevemente esta área de práctica.',
  },
  // TODO: placeholder practice area, replace with real text
  {
    slug: 'area-de-practica-5',
    title: 'Área de práctica de ejemplo 5',
    description: 'Texto de marcador de posición para describir brevemente esta área de práctica.',
  },
  // TODO: placeholder practice area, replace with real text
  {
    slug: 'area-de-practica-6',
    title: 'Área de práctica de ejemplo 6',
    description: 'Texto de marcador de posición para describir brevemente esta área de práctica.',
  },
]
