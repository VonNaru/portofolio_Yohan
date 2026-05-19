import './About.css'
import profilePhoto from '../assets/foto aing.jpeg'

function About() {
  return (
    <section id="about" className="about fade-in">
      <div className="about-container">
        <div className="about-header">
          <h2>About</h2>
          <div className="about-divider"></div>
        </div>

        <div className="about-content">
          <div className="about-image">
            <img src={profilePhoto} alt="Profile" className="about-photo" />
          </div>

          <div className="about-text">
            <h3>I'm Yohan</h3>
            <p>
              I am an Informatics student at Pradita University with a strong passion for cybersecurity and system infrastructure. Focusing my expertise on network defense, server security, and safeguarding digital environments, I regularly hone my technical skills to mitigate digital threats and build secure, reliable systems that provide great benefits to the world.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
