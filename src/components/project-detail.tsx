import { ArrowUpRight, ShoppingBag } from 'lucide-react'
import { project } from '@/lib/portfolio-project'

export function ProjectDetail() {
  return <article className="project-detail">
    <div className="project-main">
      <div className="project-overview">
        <div className="eyebrow"><span className="status-dot" /> PROJECT {project.id}</div>
        <div className="project-title-line"><ShoppingBag size={25} /><span className="status-label">{project.status}</span></div>
        <h3>{project.title}</h3>
        <p className="project-category">{project.category}</p>
        <p className="body-copy">{project.description}</p>
        <h4 className="small-label">PROJECT SCOPE</h4>
        <p className="body-copy">{project.scope.join(' · ')}</p>
        <div className="project-metrics">{project.metrics.map(metric => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
        <h4 className="small-label">TECHNOLOGIES</h4>
        <div className="technology-list">{project.techStack.map(tech => <span key={tech}>{tech}</span>)}</div>
      </div>
      <div className="project-pipeline">
        <h4>Project Pipeline <ArrowUpRight size={17} /></h4>
        <p className="project-category">Key engineering milestones</p>
        <ol>{project.pipeline.map((step, i) => <li key={step.title}><span className="step-number">{String(i + 1).padStart(2, '0')}</span><div><h5>{step.title}</h5><p>{step.description}</p></div></li>)}</ol>
      </div>
    </div>
    <div className="project-story"><h4>The Story Behind the Project</h4><p className="project-category">Situation · Task · Action · Result</p><div className="star-grid">{Object.entries(project.star).map(([title, description]) => <div key={title}><span className="star-letter">{title.slice(0, 1).toUpperCase()}</span><h5 className="small-label">{title.toUpperCase()}</h5><p>{description}</p></div>)}</div></div>
  </article>
}