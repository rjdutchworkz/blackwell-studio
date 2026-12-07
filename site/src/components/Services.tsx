import { services } from '../content/site'

export function Services() {
  return (
    <section className="section on-ivory" id="services" aria-labelledby="services-title" tabIndex={-1}>
      <div className="shell services-layout">
        <div>
          <p className="section-kicker">{services.label}</p>
          <h2 id="services-title" className="h2">{services.title}</h2>
          <p className="quiet">{services.intro}</p>
        </div>
        <dl className="line-list service-list">
          {services.items.map((item) => (
            <div className="line-item" key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
