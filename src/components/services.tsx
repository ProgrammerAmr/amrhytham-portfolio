import { servicesSection } from "@/lib/home-content";

export function Services() {
  const { title, services, otherIdea } = servicesSection;

  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="wrap">
        <h2 id="services-title" className="section-title">
          {title}
        </h2>
        <div className="service-columns">
          {services.map((service) => (
            <article key={service.name} className="service">
              <h3>{service.name}</h3>
              <p className="service-for">{service.forYou}</p>
              <h4>What you get</h4>
              <ul className="service-gets">
                {service.youGet.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h4>What you send me</h4>
              <p>{service.youSend}</p>
              <div className="service-limits">
                <h4>What's not included</h4>
                <p>{service.notIncluded}</p>
              </div>
              <a className="text-link" href={service.project.href}>
                {service.project.label}
              </a>
            </article>
          ))}
        </div>
        <p className="other-idea">
          {otherIdea.before}
          <a href={otherIdea.link.href}>{otherIdea.link.label}</a>
          {otherIdea.after}
        </p>
      </div>
    </section>
  );
}
