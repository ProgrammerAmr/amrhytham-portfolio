import { hero, mainAction, statusLabels, triagedMessages, triagePreview } from "@/lib/home-content";

export function Hero() {
  const pile = triagePreview.pileOrder.map((id) => triagedMessages.find((item) => item.id === id));

  return (
    <section aria-labelledby="hero-title">
      <div className="hero-top wrap">
        <div>
          <h1 id="hero-title">{hero.headline}</h1>
          <p className="hero-subline">{hero.subline}</p>
          <div className="hero-actions">
            <a className="main-button" href={mainAction.href}>
              {mainAction.label}
            </a>
            <a className="text-link" href={hero.workLink.href}>
              {hero.workLink.label}
            </a>
          </div>
        </div>
        {/* The same messages as the list below, so screen readers skip them. */}
        <div className="pile" aria-hidden="true">
          {pile.map((item) => item && <span key={item.id}>{item.message}</span>)}
        </div>
      </div>
      <div className="counting-line">
        <div className="wrap">
          <h2>{triagePreview.title}</h2>
          <span aria-hidden="true">{triagePreview.teamHeading}</span>
        </div>
      </div>
      <div className="wrap">
        <ol className="sorted-list">
          {triagedMessages.map((item) => (
            <li key={item.id} data-urgent={item.status === "Urgent review"}>
              <span className="sorted-status">{statusLabels[item.status]}</span>
              <span className="sorted-message">{item.message}</span>
              <span className="sorted-team">
                <span className="team-prefix">Team: </span>
                {item.team}
              </span>
            </li>
          ))}
        </ol>
        <p className="caption">{triagePreview.caption}</p>
      </div>
    </section>
  );
}
