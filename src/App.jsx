import { motion } from "framer-motion";
import {
  Github,
  Mail,
  Phone,
  Code2,
  Database,
  Layers,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      {/* HERO */}
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>
            Meshack Muli
          </h1>
          <h2>Backend-Focused Software Engineer & Full-Stack Developer</h2>
          <p>
            Designing scalable backend architectures, intelligent data-driven
            systems, and high-performance web applications.
          </p>

          <div className="buttons">
            <a href="#projects" className="primary">View Projects</a>
            <a href="#contact" className="secondary">Contact Me</a>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h3>About Me</h3>
        <p>
          Backend-focused Software Engineering undergraduate (BSc Software
          Engineering, Kisii University 2022–2027) with strong foundations in
          API development, database architecture, and structured system design.
          Passionate about backend architecture, system integration, and
          scalable application development. Founder of LM-Graphics – delivering
          technical and digital solutions.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h3>Technical Skills</h3>
        <div className="grid">
          <div className="card">
            <Code2 size={28} />
            <h4>Programming</h4>
            <p>Java, Python, JavaScript</p>
          </div>

          <div className="card">
            <Layers size={28} />
            <h4>Frameworks</h4>
            <p>Spring Boot, React</p>
          </div>

          <div className="card">
            <Database size={28} />
            <h4>Databases</h4>
            <p>MongoDB, SQL</p>
          </div>

          <div className="card">
            <Briefcase size={28} />
            <h4>Practices</h4>
            <p>Git, Agile, Microservices, Modular Design</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h3>Projects</h3>

        <div className="grid">
          <div className="card">
            <h4>Medical Management System</h4>
            <p>
              Backend-driven system for secure patient records and appointment
              scheduling. Implemented RESTful APIs, structured validation, and
              modular architecture.
            </p>
          </div>

          <div className="card">
            <h4>Haki-Record Digital OB System</h4>
            <p>
              Team-based digital occurrence book system improving data security
              and accessibility through structured backend workflows.
            </p>
          </div>

          <div className="card">
            <h4>Founder – LM-Graphics</h4>
            <p>
              Led client-based digital solutions projects involving system
              design, architecture planning, and technical implementation.
            </p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section">
        <h3>Education</h3>
        <div className="grid">
          <div className="card">
            <GraduationCap size={28} />
            <h4>Kisii University</h4>
            <p>BSc Software Engineering (2022–2027)</p>
          </div>

          <div className="card">
            <GraduationCap size={28} />
            <h4>Mango Secondary School</h4>
            <p>KCSE</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <h3>Contact</h3>
        <p><Phone size={18}/> +254741441007</p>
        <p><Mail size={18}/> lmgraphics254@gmail.com</p>
      </section>
    </div>
  );
}