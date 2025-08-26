function Contact() {
  return (
    <section className="section container" style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h2>Contact</h2>
      <p>
        Have a project in mind or want to collaborate? Reach out and let’s build something great.<br />
        You can contact me via email, phone, or LinkedIn.
      </p>
      <div style={{ margin: '2rem 0', fontSize: '1.1rem', color: '#ccc' }}>
        <div>
          <strong>Email:</strong> <a href="mailto:prabhudevah003@gmail.com" style={{ color: '#4caf50' }}>prabhudevah003@gmail.com</a>
        </div>
        <div>
          <strong>Phone:</strong> <a href="tel:+917676569234" style={{ color: '#4caf50' }}>+91 7676569234</a>
        </div>
        <div>
          <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/prabhu-hiremath-9262b82b8/" target="_blank" rel="noreferrer" style={{ color: '#4caf50' }}>linkedin.com/in/prabhu-hiremath-9262b82b8</a>
        </div>
        <div>
          <strong>GitHub:</strong> <a href="https://github.com/Prabhudevah" target="_blank" rel="noreferrer" style={{ color: '#4caf50' }}>github.com/Prabhudevah</a>
        </div>
      </div>
      <div className="cta-group" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
        <a className="btn primary" href="mailto:prabhudevah003@gmail.com" style={{ padding: '0.7rem 2rem', borderRadius: '8px', border: 'none', background: '#4caf50', color: '#fff', cursor: 'pointer', fontWeight: '500', transition: 'background 0.2s' }}>Email me</a>
        <a className="btn" href="tel:+917676569234" style={{ padding: '0.7rem 2rem', borderRadius: '8px', border: 'none', background: '#222', color: '#fff', cursor: 'pointer', fontWeight: '500', transition: 'background 0.2s' }}>Call me</a>
        <a className="btn" href="https://www.linkedin.com/in/prabhu-hiremath-9262b82b8/" target="_blank" rel="noreferrer" style={{ padding: '0.7rem 2rem', borderRadius: '8px', border: 'none', background: '#222', color: '#fff', cursor: 'pointer', fontWeight: '500', transition: 'background 0.2s' }}>LinkedIn</a>
        <a className="btn" href="https://github.com/Prabhudevah" target="_blank" rel="noreferrer" style={{ padding: '0.7rem 2rem', borderRadius: '8px', border: 'none', background: '#222', color: '#fff', cursor: 'pointer', fontWeight: '500', transition: 'background 0.2s' }}>GitHub</a>
      </div>
    </section>
  )
}

export default Contact