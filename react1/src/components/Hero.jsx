import { motion } from "framer-motion";
import { useRef } from "react";
import "../styles/hero.css";


export default function Hero() {
  const ref = useRef();

  return (
    <motion.section
      ref={ref}
      className="hero"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: .6 }}
    >
      <h1>Build Faster with Stackly</h1>
      <p>Modern tools, automation & insights in one platform.</p>
      <button className="cta">Get Started</button>
    </motion.section>
  );
}
