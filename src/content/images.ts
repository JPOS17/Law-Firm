import type { Photo } from '@/components/FramedImage'
import centroImage from '@/assets/centro-ags.webp'
import officeImage from '@/assets/office.webp'
import logo from '@/assets/logo.webp'
import logoReversed from '@/assets/logo-reversed.webp'

// Hero photos in one place, so routes, pages and the preloader always agree on the file.
export const heroImages = {
  home: centroImage,
  inner: officeImage,
} as const

// The full logo, for light backgrounds. The size is the file's own, so the page doesn't jump.
export const logoImage = { src: logo, width: 720, height: 201 } as const

// The same logo redrawn in white and grey, for dark backgrounds.
export const logoReversedImage = { ...logoImage, src: logoReversed } as const

// The photo beside the summary on the home page. Until there is one, a placeholder shows.
// To add it: save the file in src/assets, import it at the top of this file, and replace
// "undefined" with { src: yourImport, alt: 'what the photo shows' }.
export const introImage: Photo | undefined = undefined
