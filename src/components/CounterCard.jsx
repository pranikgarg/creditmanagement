import { useEffect, useState } from "react";

function CounterCard({ value, label, suffix = "" }) {
  const [count, setCount] = useState(0);

  const duration = 1400;

  useEffect(() => {
    let rafId;
    const start = performance.now();

    const animate = (time) => {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const nextValue = Math.floor(progress * value);
      setCount(nextValue);

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return (
    <article className="stat-card">
      <p className="stat-number">
        {count}
        {suffix}
      </p>
      <p className="stat-label">{label}</p>
    </article>
  );
}

export default CounterCard;
