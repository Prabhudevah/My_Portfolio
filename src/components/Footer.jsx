function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Prabhu. All rights reserved.</p>
        <div className="nav-links">
          <a href="https://github.com/Prabhudevah" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
          <a href="https://www.linkedin.com/in/prabhu-hiremath-9262b82b8/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer



