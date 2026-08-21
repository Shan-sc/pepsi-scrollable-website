import type { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

type RevealVariant = 'up' | 'left' | 'right' | 'zoom' | 'fade';

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
};

/**
 * Wrapper that fades/slides its content into view on scroll.
 */
export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
}: RevealProps) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
