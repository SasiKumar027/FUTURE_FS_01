import useReveal from "./useReveal";

const projects = [
  {
    tag: "// featured project",
    title: "Student Work-Study Management System",
    desc: "A web-based platform designed to streamline the management of student work-study programs within educational institutions. Enables administrators to post work opportunities, manage applications, monitor tasks, and track work hours. Students can explore jobs, apply, submit hours, and receive performance feedback through an interactive dashboard — improving transparency, workflow automation, and communication using a modern React.js interface.",
    tech: ["React.js", "Node.js", "MongoDB", "REST API", "Dashboard"],
    link: "https://github.com/SasiKumar027",
    num: "01",
  },
];

function ProjectCard({ project }) {
  const ref = useReveal();
  return (
    <div className="project-card reveal" ref={ref}>
      <div>
        <div className="project-tag">{project.tag}</div>
        <div className="project-title">{project.title}</div>
        <p className="project-desc">{project.desc}</p>
        <div className="project-tech">
          {project.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
        </div>
      </div>
      <div>
        <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
          View on GitHub →
        </a>
      </div>
      <div className="project-number">{project.num}</div>
    </div>
  );
}

export default function Projects() {
  const h = useReveal();
  return (
    <section id="projects" style={{ padding: "6rem 4rem" }}>
      <div className="section-header reveal" ref={h}>
        <span className="section-num">03 /</span>
        <h2 className="section-title">PROJECTS</h2>
        <div className="section-line" />
      </div>
      <div className="projects-grid">
        {projects.map((p) => <ProjectCard key={p.num} project={p} />)}
      </div>
    </section>
  );
}
