import { useCallback, useState } from 'react'
import type { WorkConcept } from '../content/work'
import { WorkComposition } from './WorkComposition'
import './work-art-direction.css'

export function WorkArtwork({ concept, title, loadNow = false, active = false }: {
  concept: WorkConcept
  title: string
  loadNow?: boolean
  active?: boolean
}) {
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const reveal = useCallback((image: HTMLImageElement) => {
    void image.decode().then(() => {
      setFailed(false)
      setReady(true)
    }).catch(() => setFailed(true))
  }, [])
  const onImage = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth) reveal(image)
  }, [reveal])
  const { stem, widths, width, height } = concept.image
  const base = `${import.meta.env.BASE_URL}work/${stem}`
  const sizes = '(prefers-reduced-motion: reduce) and (max-width: 575px) calc(100vw - 36px), (max-width: 767px) 73vw, clamp(240px, 24vw, 336px)'
  const sources = (extension: string) => widths.map((size) => `${base}-${size}.${extension} ${size}w`).join(', ')

  const photo = (
    <picture className="work-ad-photo">
        <source type="image/avif" srcSet={sources('avif')} sizes={sizes} />
        <source type="image/webp" srcSet={sources('webp')} sizes={sizes} />
        <img
          src={`${base}-${widths.at(-1)}.webp`}
          alt={concept.alt}
          width={width}
          height={height}
          loading={loadNow ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={active ? 'high' : 'low'}
          ref={onImage}
          onLoad={(event) => reveal(event.currentTarget)}
          onError={() => setFailed(true)}
          draggable={false}
        />
    </picture>
  )

  return (
    <div className="work-ad" data-ready={ready} data-concept={concept.id}>
      <WorkComposition concept={concept} title={title} photo={photo} />
      {(failed || (active && !ready)) && <p className="work-art-status" role={active ? 'status' : undefined}>{failed ? 'Artwork could not load.' : 'Loading artwork…'}</p>}
    </div>
  )
}
