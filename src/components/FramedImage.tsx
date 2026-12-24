export type Photo = {
  src: string
  // What the photo shows, for people who can't see it
  alt: string
}

type FramedImageProps = {
  // Without a photo, a placeholder of the same shape shows instead
  photo?: Photo | undefined
  placeholder: string
}

export function FramedImage({ photo, placeholder }: FramedImageProps) {
  if (!photo) {
    return (
      <div className="framed-image framed-image--placeholder" aria-hidden="true">
        {placeholder}
      </div>
    )
  }

  return <img className="framed-image" src={photo.src} alt={photo.alt} loading="lazy" />
}
