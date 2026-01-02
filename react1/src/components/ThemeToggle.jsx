import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { toggle } = useContext(ThemeContext);
  return (
    <button className="toggle" onClick={toggle}>
      🌗
    </button>
  );
}
