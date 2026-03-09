import { useState } from "react";

function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const expanded = openIndex === index;
        return (
          <article key={item.question} className={`faq-item ${expanded ? "open" : ""}`}>
            <button
              type="button"
              className="faq-trigger"
              onClick={() => setOpenIndex(expanded ? -1 : index)}
              aria-expanded={expanded}
            >
              <span>{item.question}</span>
              <span>{expanded ? "−" : "+"}</span>
            </button>
            {expanded ? <p className="faq-answer">{item.answer}</p> : null}
          </article>
        );
      })}
    </div>
  );
}

export default FaqAccordion;
