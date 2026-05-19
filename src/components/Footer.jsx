import './Footer.css'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2>Yohan</h2>
        
        <div className="footer-social">
          <a href="https://github.com/VonNaru" target="_blank" rel="noopener noreferrer" className="social-icon" title="GitHub">
            <FaGithub />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" title="Instagram">
            <FaInstagram />
          </a>
          <a href="https://www.linkedin.com/in/yohan-s-jalu-prakasa-566a213b4/" target="_blank" rel="noopener noreferrer" className="social-icon" title="LinkedIn">
            <FaLinkedin />
          </a>
        </div>
        
        <p className="footer-text">&copy; 2026 Yohan. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
