import { useMemo } from "react";

const COLORS = ["#9B4DFF", "#3FD9C2", "#FFB627", "#E0384A", "#2F6BFF", "#BDEBFF"];

export function DustParticles({ count = 28 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        top: 30 + Math.random() * 70,
        size: Math.random() > 0.7 ? 4 : 2,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 6,
        color: COLORS[i % COLORS.length],
      })),
    [count],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 6px ${p.color}`,
            animation: `dust ${p.duration}s linear ${p.delay}s infinite`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}
