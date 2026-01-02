import { motion } from "framer-motion";
import "../styles/sections.css";
import "../styles/cards.css";


const features = [
  "Lightning fast performance",
  "Team collaboration tools",
  "Cloud-ready dashboard",
  "Developer-friendly APIs"
];

export default function Features() {
  return (
    <section className="section">
      <h2>Features</h2>

      <div className="grid">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            {f}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
