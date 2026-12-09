import './SelectedProjects.css'
import { FaGithub } from 'react-icons/fa'

function SelectedProjects() {
  const projects = [
    {
      title: 'Game Pemograman Dasar',
      description: 'A fun and interactive game designed to teach fundamental programming concepts. Players learn while playing through engaging gameplay mechanics.',
      category: 'GAME',
      technologies: ['JavaScript', 'React', 'Game Dev'],
      link: 'https://github.com/VonNaru/project_game_pemograman_dasar',
      status: 'completed'
    },
    {
      title: 'Manajer Pendapatan Pengeluaran',
      description: 'A comprehensive financial management application for tracking income and expenses. Build with modern technologies for seamless user experience.',
      category: 'FINANCE APP',
      technologies: ['React', 'Node.js', 'MongoDB'],
      link: 'https://github.com/VonNaru/Manajer-pendapatan-pengeluaran',
      status: 'coming-soon'
    },
    {
      title: 'Warung Yohan',
      description: 'A modern web application for Warung Yohan, showcasing products and services with a clean and responsive interface.',
      category: 'WEB APP',
      technologies: ['React', 'CSS', 'Netlify'],
      link: 'https://warung-yohan.netlify.app/',
      status: 'completed'
    }
  ]

  return (
    <section id="selected-projects" className="selected-projects">
      <div className="container">
        <div className="showcase-header">
          <p className="showcase-label">SHOWCASE</p>
          <h2>Selected Projects</h2>
          <div className="showcase-divider"></div>
          <p className="showcase-intro">
            A collection of recent technical work highlighting programming projects and innovative solutions.
          </p>
        </div>

        <div className="projects-showcase">
          {projects.map((project, index) => (
            <div key={index} className={`showcase-card ${project.status}`}>
              <div className="showcase-image">
                <div className="image-placeholder">
                  <FaGithub size={48} color="#5B7CFF" />
                </div>
                {project.status === 'coming-soon' && (
                  <div className="coming-soon-badge">Coming Soon</div>
                )}
              </div>

              <div className="showcase-content">
                <span className="showcase-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p className="showcase-description">{project.description}</p>

                <div className="tech-tags">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`view-button ${project.status}`}
                >
                  View Case Study →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SelectedProjects
