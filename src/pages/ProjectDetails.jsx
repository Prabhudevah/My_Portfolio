import { useParams, Link } from 'react-router-dom'
import { getProjectBySlug } from '../project-data'

function ProjectDetails() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) {
    return (
      <section className="section container">
        <h2>Project not found</h2>
        <p className="lead">The project you are looking for does not exist.</p>
        <div className="cta-group" style={{ justifyContent: 'center' }}>
          <Link className="btn" to="/projects">Back to Projects</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section container" style={{ textAlign: 'left' }}>
      <Link to="/projects" className="btn" style={{ marginBottom: 20 }}>
        ← Back to Projects
      </Link>
      <h2 style={{ marginBottom: 8 }}>{project.title}</h2>
      <p className="muted" style={{ marginBottom: 20 }}>{project.description}</p>

      <div className="tags" style={{ marginBottom: 24 }}>
        {project.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>

      {project.images && project.images.length > 0 && (
        <div className="grid" style={{ marginBottom: 24 }}>
          {project.images.map((src) => (
            <img key={src} src={src} alt={project.title} style={{ width: '100%', borderRadius: 12, gridColumn: 'span 12' }} />
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {project.demo && (
          <a className="btn primary" href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>
        )}
        {project.repo && (
          <a className="btn" href={project.repo} target="_blank" rel="noreferrer">View Code</a>
        )}
      </div>
    </section>
  )
}

export default ProjectDetails


