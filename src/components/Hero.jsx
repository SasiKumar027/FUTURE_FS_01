export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg-grid" />
      <div className="hero-glow" />
      <div className="hero-glow2" />

      <div className="hero-left">
        <div className="hero-intro">
          <div className="hero-info">
            <div className="hero-tag">Full Stack Developer</div>
            <h1 className="hero-name">SASI<br />KUMAR</h1>
            <h2 className="hero-role">CHODAVARAPU</h2>
          </div>
          <img src="/profile.jpg" alt="Sasi Kumar" className="hero-photo" />
        </div>
        <p className="hero-desc">
          Building robust, scalable web applications from the ground up. Passionate about
          clean code, seamless user experiences, and turning complex problems into elegant solutions.
        </p>
        <div className="hero-btns">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-outline">Get In Touch</a>
          <a href="/resume.pdf" download className="btn-outline">↓ Resume</a>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-card">
          <div className="card-label">// quick.stats</div>
          <div className="stat-row">
            <div className="stat-item">
              <div className="stat-num">1+</div>
              <div className="stat-lbl">Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">5+</div>
              <div className="stat-lbl">Languages</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">∞</div>
              <div className="stat-lbl">Passion</div>
            </div>
          </div>
          <div className="card-divider" />
          <div className="card-label">// core.stack</div>
          <div className="card-skill-list">
            {["Python", "C++", "SQL", "React.js", "Git", "Postman"].map((s) => (
              <span key={s} className="skill-chip">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
