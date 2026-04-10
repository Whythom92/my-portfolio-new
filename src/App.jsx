import { FaGithub, FaLinkedin } from 'react-icons/fa'
import myImage from './assets/splash.jpg'
import './App.css'
import ProjectCard from './components/ProjectCard'
import appointmentImg from './assets/appointment.png'
import issueImg from './assets/issue.png'

function App() {
  return (
    <div className="container">
      <header>
        <h1>Thomas Whyte</h1>
        <p>Frontend Developer / Data Analyst</p>

        <div className="profile-wrapper">
          <img src={myImage} alt="Thomas Whyte" className="profile-img" />
        </div>

        <div className="socials">
          <a href="https://github.com/Whythom92" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>

          <a href="https://www.linkedin.com/in/thomaswhyte/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
        </div>
      </header>

      {/* PROJECTS */}
      <section>
        <h2>Projects</h2>

        <ProjectCard 
          title="Appointment App"
          description="A booking system built with JavaScript and React."
          image={appointmentImg}
        />

        <ProjectCard 
          title="Issue Tracker"
          description="Create tickets"
          image={issueImg}
        />
      </section>

      {/* SKILLS */}
      <section>
        <h2>Skills</h2>
        <p>React • JavaScript • HTML • CSS • Git • Python • Figma • Excel • SQL</p>
      </section>
    </div>
  )
}

export default App