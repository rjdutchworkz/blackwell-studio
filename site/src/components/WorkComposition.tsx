import type { ReactNode } from 'react'
import type { WorkConcept } from '../content/work'

export function WorkComposition({ concept, title, photo }: {
  concept: WorkConcept
  title: string
  photo: ReactNode
}) {
  const name = <p className="ad-name">{title}</p>
  const headline = <p className="ad-headline">{concept.headline}</p>
  const description = <p className="ad-description">{concept.description}</p>
  const action = <p className="ad-action">{concept.action} <span aria-hidden="true">→</span></p>
  const image = <div className="ad-image">{photo}</div>

  switch (concept.id) {
    case 'alderfen-road':
      return <div className="ad-layout ad-road">
        {image}
        <header>{name}{action}</header>
        <div className="ad-statement">{headline}{description}</div>
      </div>
    case 'alderfen-weekend':
      return <div className="ad-layout ad-weekend">
        {image}
        <div className="ad-postcard">{headline}{description}</div>
        <footer>{name}{action}</footer>
      </div>
    case 'alderfen-route':
      return <div className="ad-layout ad-route">
        {image}
        <div className="ad-sign">{headline}</div>
        <footer>{name}{action}</footer>
      </div>
    case 'mereform-routine':
      return <div className="ad-layout ad-routine">
        <div className="ad-column">{name}{headline}{description}{action}</div>
        {image}
      </div>
    case 'mereform-joinery':
      return <div className="ad-layout ad-joinery">
        {name}{headline}{image}
        <footer>{description}{action}</footer>
      </div>
    case 'mereform-layout':
      return <div className="ad-layout ad-floorplan">
        {image}
        <header>{name}</header>
        <div className="ad-plan-copy">{headline}{action}</div>
      </div>
    case 'fenmere-cedar':
      return <div className="ad-layout ad-cedar">
        {image}
        <header>{name}{headline}</header>
        <footer>{action}</footer>
      </div>
    case 'fenmere-dusk':
      return <div className="ad-layout ad-dusk">
        {image}
        <header>{name}</header>
        <footer>{headline}{action}</footer>
      </div>
    case 'fenmere-boundary':
      return <div className="ad-layout ad-boundary">
        {image}
        <div className="ad-scent-label">{name}{headline}{description}</div>
        <footer>{action}</footer>
      </div>
    case 'halvard':
      return <div className="ad-layout ad-halvard ad-legacy">
        <header>{name}<span aria-hidden="true">BAKED BEFORE DAWN</span></header>
        {image}
        <footer>{headline}{action}</footer>
      </div>
    case 'marlow':
      return <div className="ad-layout ad-marlow ad-legacy">
        {name}
        <div className="ad-recital">{headline}{description}</div>
        {image}
        <footer>{action}</footer>
      </div>
    case 'ottervale':
      return <div className="ad-layout ad-ottervale ad-legacy">
        {name}
        {image}
        <footer><div>{headline}{description}</div>{action}</footer>
      </div>
    default:
      return <div className="ad-layout ad-joinery">
        {name}{headline}{image}
        <footer>{description}{action}</footer>
      </div>
  }
}
