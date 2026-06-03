import useReveal from "./useReveal";

const skillCategories = [
  { title: "// languages", items: ["C", "C++", "Python", "SQL"] },
  { title: "// tools & platforms", items: ["Git", "GitHub", "Postman", "VS Code"] },
  { title: "// frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
  { title: "// concepts", items: ["REST APIs", "CRUD", "OOP", "Database Design"] },
];

function SkillCard({ category, delay }) {
  const ref = useReveal();
  return (
    <div className={`skill-category reveal reveal-delay-${delay}`} ref={ref}>
      <div className="skill-cat-title">{category.title}</div>
      <div className="skill-items">
        {category.items.map((item) => (
          <span key={item} className="skill-item">{item}</span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const h = useReveal();
  return (
    <section id="skills" className="skills-section">
      <div className="section-header reveal" ref={h}>
        <span className="section-num">02 /</span>
        <h2 className="section-title">SKILLS</h2>
        <div className="section-line" />
      </div>
      <div className="skills-grid">
        {skillCategories.map((cat, i) => (
          <SkillCard key={cat.title} category={cat} delay={(i % 3) + 1} />
        ))}
      </div>
    </section>
  );
}
