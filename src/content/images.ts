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
