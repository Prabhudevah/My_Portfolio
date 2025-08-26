import resumePdf from '../assets/resume/Prabhu_H.pdf'
function Home({ handleResumeDownload }) {
  return (
    <div className="hero-inner" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      minHeight: '70vh'
    }}>
      <span style={{ fontSize: '1.2rem', color: '#ff4081', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span>👨‍💻</span> Aspiring Software Developer
      </span>
      <h1 style={{ fontWeight: 'bold', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
        Hi, I'm Prabhu <span role="img" aria-label="wave">👋</span>
      </h1>
      <p style={{ fontSize: '1.1rem', color: '#ccc', maxWidth: 600, marginBottom: '1.5rem' }}>
        A passionate Software Developer with strong skills in Python, Java, JavaScript, and SQL, with hands-on experience in frameworks like React.js, Node.js, Spring Boot, and Hibernate. I enjoy building clean, efficient, and user-friendly applications that solve real-world problems.<br />
        My focus is on full-stack development, scalable backend solutions, and AI-powered applications. I have completed 4 years of education and delivered multiple projects using technologies like Python, Java, React.js, Node.js, and Machine Learning.
      </p>
      <div style={{
        display: 'flex',
        gap: '2rem',
        justifyContent: 'center',
        marginBottom: '2rem'
      }}>
        <div>
          <span style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#4caf50' }}>4+</span><br />
          <span style={{ fontSize: '1rem', color: '#aaa' }}>Years Education</span>
        </div>
        <div>
          <span style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#4caf50' }}>3+</span><br />
          <span style={{ fontSize: '1rem', color: '#aaa' }}>Projects Completed</span>
        </div>
        <div>
          <span style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#4caf50' }}>10+</span><br />
          <span style={{ fontSize: '1rem', color: '#aaa' }}>Technologies</span>
        </div>
      </div>
      <div className="cta-group" style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <a className="btn primary" href="/projects">View Projects</a>
        <a className="btn" href="/contact">Contact Me</a>
        <a className="btn" href="/about">About Me</a>
      </div>
      <div style={{
        background: 'rgba(255,255,255,0.05)',
        padding: '2rem',
        borderRadius: '1rem',
        maxWidth: 600,
        width: '100%',
        marginBottom: '1rem'
      }}>
        <h2 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>Resume</h2>
        <p style={{ marginBottom: '1rem', color: '#ccc' }}>
          Download or view my detailed resume to learn more about my experience and skills.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <a className="btn primary" href={resumePdf} target="_blank" rel="noreferrer">View Resume</a>
          <button className="btn" onClick={handleResumeDownload}>Download PDF</button>
        </div>
      </div>
    </div>
  )
}

export default Home