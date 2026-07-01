import "./Header.css";
import { useEffect, useState } from "react";
import { FaBolt, FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [sticky, setSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={sticky ? "header sticky" : "header"}>
      <div className="container navbar">

        <div className="logo">
          <FaBolt className="logo-icon" />
          <span>ElectroFix</span>
        </div>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>

          <button className="btn nav-btn">
            Book Service
          </button>
        </nav>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>
    </header>
  );
}

export default Header;