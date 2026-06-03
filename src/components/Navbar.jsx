import { useState, useEffect } from "react";

const links = ["about", "skills", "projects", "blog", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = document.querySelectorAll("section[id]");
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 100) setActive(s.id);
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="#hero" className="nav-logo">SK / 027</a>
      <ul className="nav-links">
        {links.map((link) => (
          <li key={link}>
            <a href={`#${link}`} className={active === link ? "active" : ""}>
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
