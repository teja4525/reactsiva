import { useState } from "react";
import "../styles/faq.css";

const faqs = [
  { q: "Is Stackly beginner friendly?", a: "Yes — it is simple and easy to use." },
  { q: "Does it support APIs?", a: "Yes — REST and GraphQL are supported." },
  { q: "Is dark mode available?", a: "Yes — toggle theme anytime." },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="section">
      <h2>FAQ</h2>

      <div className="faq-wrapper">
        {faqs.map((f, i) => (
          <div
            key={i}
            className={`faq-item ${open === i ? "open" : ""}`}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <div className="faq-question">
              {f.q}
              <span className="faq-icon">⌄</span>
            </div>

            <div className="faq-answer">{f.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
