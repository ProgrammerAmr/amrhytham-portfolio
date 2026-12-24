import { mainAction, selectedWork, statusLabels } from "@/lib/home-content";

export function SelectedWork() {
  const { triage, counter } = selectedWork;

  return (
    <section id="work" className="work wrap" aria-labelledby="work-title">
      <h2 id="work-title" className="section-title">
        {selectedWork.title}
      </h2>

      <article id="smart-support-triage" className="triage-card">
        <div className="triage-intro">
          <h3>{triage.name}</h3>
          <p>{triage.summary}</p>
          <a className="text-link" href={triage.link.href}>
            {triage.link.label}
          </a>
        </div>
        <div className="triage-proof">
          <blockquote>{triage.example.message}</blockquote>
          <dl className="decision">
            <div>
              <dt>Status</dt>
              <dd>{statusLabels[triage.example.status]}</dd>
            </div>
            <div>
              <dt>Team it chose</dt>
              <dd>{triage.example.team}</dd>
            </div>
            <div>
              <dt>Reason it gave</dt>
              <dd>{triage.example.reason}</dd>
            </div>
          </dl>
          <p className="caption">{triage.exampleCaption}</p>
          <p className="triage-result">{triage.result}</p>
          <p className="triage-conditions">{triage.conditions}</p>
        </div>
      </article>

      <div className="work-end">
        <article id="smart-object-counter" className="counter-card">
          <h3>{counter.name}</h3>
          <p className="counter-summary">{counter.summary}</p>
          {counter.media && (
            <video controls preload="metadata" src={counter.media.src}>
              {counter.media.description}
            </video>
          )}
          <p>{counter.result}</p>
        </article>
        <a className="main-button" href={mainAction.href}>
          {mainAction.label}
        </a>
      </div>
    </section>
  );
}
