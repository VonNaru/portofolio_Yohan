import './ProfessionalSkills.css'
import profilePhoto from '../assets/foto aing.jpeg'
import teamPhoto from '../assets/orang kerja sama.jpeg'
import { FaHtml5, FaCss3Alt, FaJs, FaPython, FaDatabase, FaNetworkWired } from 'react-icons/fa'

function ProfessionalSkills() {
  const skills = [
    {
      icon: <FaHtml5 className="skill-icon-svg" />,
      title: 'HTML',
      description: 'Semantic structures & SEO accessibility.'
    },
    {
      icon: <FaCss3Alt className="skill-icon-svg" />,
      title: 'CSS',
      description: 'Modern layouts with Grid and Tailwind.'
    },
    {
      icon: <FaJs className="skill-icon-svg" />,
      title: 'JavaScript',
      description: 'Dynamic logic and API integration.'
    },
    {
      icon: <FaPython className="skill-icon-svg" />,
      title: 'Python',
      description: 'Security automation and scripting tools.'
    },
    {
      icon: <FaDatabase className="skill-icon-svg" />,
      title: 'Database',
      description: 'Data management and security protocols.'
    },
    {
      icon: <FaNetworkWired className="skill-icon-svg" />,
      title: 'Networking',
      description: 'Network protocols and infrastructure defense.'
    }
  ]

  return (
    <section id="professional-skills" className="professional-skills">
      <div className="skills-container">
        <div className="skills-left">
          <p className="tech-expertise">TECHNICAL EXPERTISE</p>
          <h2>Professional Skills</h2>
          <div className="skills-divider"></div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="skills-right">
          <div className="skills-image-card">
            <img src={teamPhoto} alt="Team" className="skills-image" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProfessionalSkills
