import React, { useRef, useState } from 'react';

export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
  ...rest
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
  });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 20, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`,
      transition: 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)',
    });

    if (glare) {
      setGlarePos({
        x: Math.round(px * 100),
        y: Math.round(py * 100),
        opacity: 1,
      });
    }
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
      transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ...style, transformStyle: 'preserve-3d', willChange: 'transform' }}
      className={`relative ${className}`}
      {...rest}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
          style={{
            opacity: glarePos.opacity * 0.22,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 62%)`,
          }}
        />
      )}
    </div>
  );
}
