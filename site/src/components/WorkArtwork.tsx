import { useCallback, useState } from 'react'
import type { WorkConcept } from '../content/work'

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
  const sizes = concept.theme ? '(max-width: 767px) 73vw, clamp(240px, 24vw, 336px)' : {
    wide: '(min-width: 1000px) 750px, 85vw',
    portrait: '(min-width: 768px) 320px, 85vw',
    square: '(min-width: 768px) 465px, 85vw',
  }[concept.format]
  const sources = (extension: string) => widths.map((size) => `${base}-${size}.${extension} ${size}w`).join(', ')

  return (
    <div className={`work-ad work-ad--${concept.format} work-ad--${concept.id}${concept.theme ? ` work-ad--${concept.theme}` : ''}`} data-ready={ready}>
      <p className="work-ad-brand">{title}</p>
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
      <div className="work-ad-copy">
        <p className="work-ad-headline">{concept.headline}</p>
        <p>{concept.description}</p>
        <p className="work-ad-action">{concept.action} <span aria-hidden="true">→</span></p>
      </div>
      {active && !ready && <p className="work-art-status" role="status">{failed ? 'Artwork could not load.' : 'Loading artwork…'}</p>}
    </div>
  )
}
