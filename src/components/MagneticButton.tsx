import React, { useRef } from 'react';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  flame?: boolean;
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  strength = 0.24,
  flame = true,
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (el) {
      const fine = window.matchMedia('(pointer: fine)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (fine && !reduced) {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        const maxShift = 6;
        const tx = Math.max(-maxShift, Math.min(maxShift, relX * strength));
        const ty = Math.max(-maxShift, Math.min(maxShift, relY * strength));
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
    onMouseLeave?.(e);
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${flame ? 'btn-flame' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
