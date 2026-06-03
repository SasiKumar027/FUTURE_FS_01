import useReveal from "./useReveal";

export default function Resume() {
  const h = useReveal();
  const l = useReveal();
  const r = useReveal();

  return (
    <section id="resume" className="resume-section">
      <div className="section-header reveal" ref={h}>
        <span className="section-num">04 /</span>
        <h2 className="section-title">RESUME</h2>
        <div className="section-line" />
      </div>
      <div className="resume-wrapper">
        <div className="resume-col reveal" ref={l}>
          <h3>EDUCATION</h3>
          <div className="resume-item">
            <div className="resume-item-title">B.Tech in Computer Science</div>
            <div className="resume-item-sub">2023 – 2027 · Current</div>
            <div className="resume-item-desc">
              Pursuing a Bachelor's in Computer Science & Engineering with focus on
              full-stack development, data structures, algorithms, and database management.
            </div>
          </div>
          <div className="resume-item">
            <div className="resume-item-title">Full Stack Web Dev Internship</div>
            <div className="resume-item-sub">Future Interns · 2025</div>
            <div className="resume-item-desc">
              Building real-world web applications as part of an industry internship
              program, working across frontend (React.js) and backend (Node.js, MongoDB).
            </div>
          </div>
        </div>

        <div className="resume-col reveal" ref={r}>
          <h3>EXPERIENCE & SKILLS</h3>
          <div className="resume-item">
            <div className="resume-item-title">Full Stack Developer Intern</div>
            <div className="resume-item-sub">Future Interns · 2025</div>
            <div className="resume-item-desc">
              Developed portfolio websites, CRM systems, and business web applications.
              Practiced REST API design, Git workflows, and modern React component patterns.
            </div>
          </div>
          <div className="resume-item">
            <div className="resume-item-title">Languages & Tools</div>
            <div className="resume-item-sub">Technical Proficiency</div>
            <div className="resume-item-desc">
              C, C++, Python, SQL, HTML5, CSS3, JavaScript, React.js, Git, GitHub, Postman, VS Code.
            </div>
          </div>
          <a href="/resume.pdf" className="resume-download" target="_blank" rel="noreferrer noopener">
            ↓ Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
