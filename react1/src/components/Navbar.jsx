import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/navbar.css";

export default function Navbar() {
  const { dark, toggle } = useContext(ThemeContext);

  return (
    <nav className={`nav ${dark ? "nav-dark" : ""}`}>
      <h2 className="logo">Stackly</h2>

      <div className="links">
        <a href="/">Home</a>
        <a href="/login">Login</a>
        
        <a href="/contact">Contact</a>
      </div>

      <button className="toggle" onClick={toggle}>
        {dark ? "🌞" : "🌙"}
      </button>
    </nav>
  );
}




