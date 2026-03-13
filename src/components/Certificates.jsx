const certificates = [
  {
    title: "Agile Scrum Certification",
    file: "/certificates/Agile Scrume Certification.pdf",
  },
  {
    title: "Cisco Certified Support Technician Cybersecurity",
    file: "/certificates/Cisco Certified Support Technician Cybersecurity.pdf",
  },
  {
    title: "Information Technology Specialist in Cybersecurity",
    file: "/certificates/Cybersecurity.pdf",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="section-heading">
        <span>04</span>
        <h2>Certificates</h2>
      </div>

      <div className="certificate-grid">
        {certificates.map((item, index) => (
          <div className="certificate-card" key={index}>
            <h3>{item.title}</h3>
            <a href={item.file} target="_blank" rel="noreferrer" className="btn primary-btn">
              View Certificate
            </a>
            
          </div>
        ))}
      </div>
    </section>
  );
}