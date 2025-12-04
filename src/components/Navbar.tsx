import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "patents", label: "Patents" },
  { id: "achievements", label: "Achievements" },
  { id: "about", label: "Journey" },
  { id: "contact", label: "Contact" }
];

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = NAV_ITEMS.map((item) =>
        document.getElementById(item.id)
      ).filter(Boolean) as HTMLElement[];

      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (const sec of sections) {
        if (
          scrollPos >= sec.offsetTop &&
          scrollPos < sec.offsetTop + sec.offsetHeight
        ) {
          setActive(sec.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-inner">
        <button
          className="navbar-logo"
          type="button"
          onClick={() => handleClick("home")}
        >
          <img 
            src="IMG_4051.jpg" 
            alt="Pawan Kumar" 
            className="logo-mark"
          />
          <span className="logo-text">
            Pawan Kumar
          </span>
        </button>
        <nav className="navbar-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${active === item.id ? "active" : ""}`}
              onClick={() => handleClick(item.id)}
              aria-label={item.label}
            >
              <span className="nav-link-text">{item.label}</span>
              <span className="nav-link-popup">{item.label}</span>
            </button>
          ))}
        </nav>
        <a href="#contact" className="navbar-cta" aria-label="Hire me">
          <span className="nav-link-text">Hire me</span>
          <span className="nav-link-popup">Hire me</span>
        </a>
      </div>
    </header>
  );
};

export default Navbar;


