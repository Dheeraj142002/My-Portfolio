export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">

        <p className="hello">
          Hello<span>.</span>
        </p>

        <h3>I’m Dheeraj</h3>

        <h1>Software Developer</h1>

        

        <div className="hero-buttons">

          {/* GitHub */}
          <a
            href="https://github.com/Dheeraj142002"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            GitHub
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/dheeraj-narayankar-a4951426a/"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            LinkedIn
          </a>

          {/* Resume */}
          <a
            href="/resume/DHEERAJRESUME.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            Resume
          </a>

        </div>

      </div>
    </section>
  );
}