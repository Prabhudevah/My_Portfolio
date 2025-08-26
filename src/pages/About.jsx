import profileImg from '../assets/Mypicture.jpeg'
import resumePdf from '../assets/resume/Prabhu_H.pdf'
function About() {
  const handleResumeDownload = () => { 
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Prabhu_Resume.pdf';
    link.click();
  };

  const experiences = [
    {
      role: 'Intern - Frontend Developer',
      company: 'Grow Tech.',
      period: '2023 - Present',
      description: 'Building responsive web applications using React and modern JavaScript.'
    },
    {
      role: 'Web Developer Intern',
      company: 'Rooman Technologies',
      period: '2022 - 2023',
      description: 'Developed and maintained client websites using HTML, CSS, and JavaScript.'
    }
  ];

  return (
    <section className="section container">
      <div className="profile-section">
        <div className="profile-image">
          <img src={profileImg} alt="Prabhu" />
        </div>
        <div className="profile-info">
          <h2>About Me</h2>
          <p className="lead">
            I'm Prabhu a passionate developer who loves creating intuitive web experiences.
          </p>
          <p className="muted">
            I specialize in building responsive websites and web applications using modern
            technologies. When I'm not coding, you'll find me exploring new frameworks
            and contributing to open-source projects.
          </p>
          <button className="btn primary" onClick={handleResumeDownload}>
            📄 Download Resume
          </button>
        </div>
      </div>

      <div className="experience-section">
        <h3>Experience</h3>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>{exp.role}</h4>
                <p className="company">{exp.company}</p>
                <p className="period">{exp.period}</p>
                <p className="description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About


