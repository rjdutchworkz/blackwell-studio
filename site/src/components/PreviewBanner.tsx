import { banner } from '../content/site'
import { IS_LAUNCH } from '../launch'

export function PreviewBanner({ inert = false }: { inert?: boolean }) {
  if (IS_LAUNCH) return null
  return (
    <div className="preview-banner" role="region" aria-label="Design preview" {...(inert ? { inert: true } : {})}>
      {banner}
    </div>
  )
}
