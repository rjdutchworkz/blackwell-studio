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
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const duplicate = approached && !reduceMotion
  const displayed = approached || reduceMotion ? advertisements : advertisements.slice(0, 4)
  const moving = duplicate && ready && visible && inView && !paused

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
    const decode = () => Promise.all(Array.from(track.querySelectorAll('img'), (image) => image.decode()))
    setFailed(false)
    void decode().then(() => {
      if (!cancelled) setReady(true)
    }).catch(() => {
      if (!cancelled) setFailed(true)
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
          <div className="work-stage" ref={stage} data-failed={failed}>
            <div className="work-track" ref={rail} data-ready={ready} data-moving={moving}>
              {(duplicate && !failed ? [false, true] : [false]).map((copy) => (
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
                        loadNow={duplicate && !failed}
                      />
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="work-gallery-footer">
            <details className="editorial-details concept-details">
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
            {!reduceMotion && !failed && (
              <button
                className="work-gallery-toggle"
                type="button"
                aria-label={paused ? 'Play gallery' : 'Pause gallery'}
                onClick={() => setPaused(!paused)}
              >
                <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span>
                {paused ? 'Play' : 'Pause'}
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
