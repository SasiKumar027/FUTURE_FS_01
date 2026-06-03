import useReveal from "./useReveal";

export default function About() {
  const h = useReveal();
  const t = useReveal();
  const d = useReveal();

  return (
    <section id="about" style={{ padding: "6rem 4rem" }}>
      <div className="section-header reveal" ref={h}>
        <span className="section-num">01 /</span>
        <h2 className="section-title">ABOUT ME</h2>
        <div className="section-line" />
      </div>
      <div className="about-wrapper">
        <div className="about-text reveal" ref={t}>
          <p>
            Hi, I'm <span>Chodavarapu Sasi Kumar</span>, a passionate{" "}
            <span>Full Stack Developer</span> with a strong foundation in both
            frontend and backend technologies. I enjoy building web solutions
            that are not just functional, but meaningful.
          </p>
          <p>
            I specialize in working with <span>C, C++, Python, and SQL</span>,
            complemented by hands-on experience with modern developer tools like{" "}
            <span>Git</span> and <span>Postman</span>. My approach to
            development is always user-first — clean, efficient, and built to last.
          </p>
          <p>
            Currently interning at <span>Future Interns</span> as a Full Stack
            Web Development intern, sharpening real-world development skills and
            building industry-ready projects.
          </p>
          <p>
            I actively participate in tech competitions and hackathons. Recently, I participated in the <span>VISA 24 Hours AI Hackathon</span> conducted by <span>Shaastra, IIT Madras</span>, where I enhanced my skills in AI, teamwork, and problem-solving. This experience was instrumental in broadening my technical horizons and collaborative abilities, which I'm eager to apply in future projects.
            <a href="/certificate-iit.pdf" target="_blank" rel="noopener noreferrer" className="cert-btn">View Certificate →</a>
          </p>
        </div>
        <div className="about-details reveal" ref={d}>
          {[
            ["Name", "Chodavarapu Sasi Kumar"],
            ["Role", "Full Stack Developer"],
            ["Email", "sasikumarchodavarapu2005@gmail.com"],
            ["GitHub", "github.com/SasiKumar027"],
            ["Status", "● Available for Opportunities", true],
          ].map(([key, val, accent]) => (
            <div className="detail-row" key={key}>
              <span className="detail-key">{key}</span>
              <span className={`detail-val ${accent ? "available" : ""}`}>{val}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
