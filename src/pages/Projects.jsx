import { Link } from 'react-router-dom'
import { projects } from '../project-data'

function ProjectCard({ title, description, tags, slug }) {
  return (
    <Link className="card" to={`/projects/${slug}`}>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tags">
        {tags.map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
      </div>
    </Link>
  )
}

function Projects() {
  return (
    <section className="section container">
      <h2>Projects</h2>
      <p className="lead">Selected work that balances clarity, performance, and maintainability.</p>
      <div className="grid">
        {projects.map((p) => (
          <ProjectCard key={p.slug} {...p} />
        ))}
      </div>
    </section>
  )
}

export default Projects


