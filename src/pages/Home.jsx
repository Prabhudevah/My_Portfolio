import { Link } from 'react-router-dom'
function Home() {
  return (
    <header id="top" className="hero">
      <div className="container">
        <div className="hero-inner">
          <p className="eyebrow">Frontend Developer</p>
          <h1 className="headline">Designing delightful UIs and performant web apps</h1>
          <p className="subhead">
            I craft responsive, accessible experiences with React, modern CSS, and a product mindset.
          </p>
          <div className="cta-group">
            <Link className="btn primary" to="/projects">View Projects</Link>
            <Link className="btn" to="/contact">Get in touch</Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Home


