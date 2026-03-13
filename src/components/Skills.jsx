import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaJava
} from "react-icons/fa";

import { SiMongodb, SiMysql } from "react-icons/si";

export default function Skills() {

const skills = [
  { icon: <FaHtml5 />, name: "HTML" },
  { icon: <FaCss3Alt />, name: "CSS" },
  { icon: <FaJs />, name: "JavaScript" },
  { icon: <FaReact />, name: "React" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <SiMysql />, name: "SQL" },
  { icon: <FaPython />, name: "Python" },
  { icon: <FaJava />, name: "Java" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <FaGithub />, name: "GitHub" }
];

return (

<section id="skills" className="section">

<div className="section-heading">
<span>02</span>
<h2>Skills</h2>
</div>

<div className="skills-grid">

{skills.map((skill, index) => (

<div key={index} className="skill-card">

<div className="skill-icon">
{skill.icon}
</div>

<p>{skill.name}</p>

</div>

))}

</div>

</section>

);

}