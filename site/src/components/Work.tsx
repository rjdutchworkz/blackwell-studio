import { useEffect, useRef, useState } from 'react'
import { workCampaigns, workSection } from '../content/work'
import { goTo } from '../lib/navigate'
import { WorkArtwork } from './WorkArtwork'

const conceptRounds = Math.max(...workCampaigns.map((campaign) => campaign.concepts.length))
const advertisements = Array.from({ length: conceptRounds }, (_, index) =>
  workCampaigns.flatMap((campaign) => {
    const concept = campaign.concepts[index]
    return concept ? [{ campaign, concept }] : []
  }),
).flat()
const pixelsPerSecond = 32

export function Work() {
  const stage = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const firstLoop = useRef<HTMLDivElement>(null)
  const [approached, setApproached] = useState(false)
  const [inView, setInView] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [paused, setPaused] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const [unavailable, setUnavailable] = useState<string[]>([])
  const duplicate = approached && !reduceMotion
  const available = advertisements.filter(({ concept }) => !unavailable.includes(concept.id))
  const staticFallback = duplicate && available.length < 2
  const canLoop = duplicate && !staticFallback
  const displayed = duplicate && available.length
    ? available
    : approached || reduceMotion ? advertisements : advertisements.slice(0, 4)
  const moving = canLoop && ready && visible && inView && !paused && !notesOpen

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReduceMotion(preference.matches)
    const updateVisibility = () => setVisible(!document.hidden)
    updateMotion()
    updateVisibility()
    preference.addEventListener('change', updateMotion)
    document.addEventListener('visibilitychange', updateVisibility)
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.1)
      // Prepare the full loop when enough of the exhibition is visible to browse.
      if (entry.intersectionRatio >= 0.35) setApproached(true)
    }, { threshold: [0.1, 0.35] })
    if (stage.current) observer.observe(stage.current)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (!duplicate || !firstLoop.current || !rail.current) {
      setReady(false)
      setUnavailable([])
      return
    }
    const group = firstLoop.current
    const track = rail.current
    let cancelled = false
    const measure = () => {
      const duration = group.getBoundingClientRect().width / pixelsPerSecond
      if (duration > 0) track.style.setProperty('--loop-duration', `${duration}s`)
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(group)
    const artwork = Array.from(track.querySelectorAll<HTMLElement>('.work-ad[data-concept]'))
    const decoded = artwork.map(async (ad) => {
      const image = ad.querySelector('img')
      if (!image) throw new Error('Campaign image missing')
      await image.decode()
    })
    void Promise.allSettled(decoded).then((results) => {
      if (cancelled) return
      const failedIds = new Set<string>()
      results.forEach((result, index) => {
        const id = artwork[index]?.dataset.concept
        if (result.status === 'rejected' && id) failedIds.add(id)
      })
      setUnavailable([...failedIds])
      setReady(true)
    })
    return () => {
      cancelled = true
      resize.disconnect()
    }
  }, [duplicate])

  return (
    <section className="section on-dark" id="work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="shell">
        <div className="section-head">
          <h2 id="work-title" className="h2">{workSection.title}</h2>
          <p className="quiet">{workSection.note}</p>
        </div>
        <div className="work-exhibition">
          <div className="work-stage" ref={stage} data-failed={staticFallback}>
            <div className="work-track" ref={rail} data-ready={ready} data-moving={moving}>
              {(canLoop ? [false, true] : [false]).map((copy) => (
                <div
                  className="work-loop"
                  key={String(copy)}
                  ref={copy ? undefined : firstLoop}
                  aria-hidden={copy || undefined}
                  inert={copy || undefined}
                >
                  {displayed.map(({ campaign, concept }, index) => (
                    <article
                      key={concept.id}
                      className="work-tile"
                      aria-label={`${campaign.title}, ${concept.approach} advertisement`}
                    >
                      <WorkArtwork
                        title={campaign.title}
                        concept={concept}
                        active={!copy && index === 0}
                        loadNow={canLoop}
                      />
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="work-gallery-footer">
            <details className="editorial-details concept-details" onToggle={(event) => setNotesOpen(event.currentTarget.open)}>
              <summary>Campaign notes</summary>
              <dl className="campaign-brief">
                {workCampaigns.map((campaign) => (
                  <div key={campaign.id}>
                    <dt>{campaign.title} · {campaign.category}</dt>
                    <dd>{campaign.objective} {campaign.concepts.map((concept) => concept.approach).join(' · ')}.</dd>
                  </div>
                ))}
              </dl>
            </details>
            {!reduceMotion && !staticFallback && (
              <button
                className="work-gallery-toggle"
                type="button"
                onClick={() => setPaused(!paused)}
              >
                <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span>
                {paused ? 'Play' : 'Pause'}<span className="sr-only"> gallery</span>
              </button>
            )}
          </div>
        </div>
        <div className="work-enquiry">
          <a href="#quote" onClick={(event) => {
            event.preventDefault()
            goTo('quote')
          }}>
            Let’s create something for your brand. <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
