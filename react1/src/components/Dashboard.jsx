import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <motion.section
      className="section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
    >
      <h2>Product Dashboard Preview</h2>
      <div className="dashboard-box">
        <p>Interactive analytics & realtime metrics</p>
      </div>
    </motion.section>
  );
}
