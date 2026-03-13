const projects = [
  {
    title: "Live Meeting & Real-Time Collaboration Platform",
    tech: ["MERN", "WebRTC", "Socket.IO", "JWT"],
    desc: "Built a full-stack real-time meeting application supporting video conferencing, instant chat, collaborative whiteboard, secure authentication, and room management.",
    image: "/images/meeting-project.jpg",
    github: "https://github.com/Dheeraj142002",
  },
  {
    title: "Feel Free To Book - Hotel Booking Application",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    desc: "Developed a hotel booking system with real-time room availability, booking management, secure login, cancellation flow, and a responsive user interface.",
    image: "/images/hotel-project.jpg",
    github: "https://github.com/Dheeraj142002",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <span>03</span>
        <h2>Projects</h2>
      </div>

      <div className="projects-showcase">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`project-showcase-item ${index % 2 !== 0 ? "reverse" : ""}`}
          >
            <div className="project-showcase-text">
              <h3>{project.title}</h3>

              <div className="project-tags">
                {project.tech.map((item, i) => (
                  <span key={i} className="project-tag">
                    {item}
                  </span>
                ))}
              </div>

              <p>{project.desc}</p>

              <div className="project-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-main-btn"
                >
                  View GitHub
                </a>
              </div>
            </div>

            <div className="project-showcase-image-wrap">
              <img
                src={project.image}
                alt={project.title}
                className="project-showcase-image"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}