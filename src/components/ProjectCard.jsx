function ProjectCard({ title, description, image }) {
  return (
    <div className="project-card">
      <div className="project-content">
        
        <div className="project-text">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>

        <img src={image} alt={title} className="project-img" />

      </div>
    </div>
  )
}

export default ProjectCard