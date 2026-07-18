"use client";
import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  /** Dirección desde la que entra el elemento */
  from?: 'up' | 'down' | 'left' | 'right' | 'none';
  /** Retraso en milisegundos, útil para animaciones escalonadas */
  delay?: number;
  /** Clases extra para el contenedor */
  className?: string;
};

const OFFSETS: Record<NonNullable<RevealProps['from']>, string> = {
  up: 'translate-y-8',
  down: '-translate-y-8',
  left: 'translate-x-8',
  right: '-translate-x-8',
  none: '',
};

/**
 * Envuelve cualquier contenido y lo anima (fade + slide) cuando entra
 * en el viewport, usando IntersectionObserver. Funciona igual en
 * escritorio y en móvil, ya que no depende de :hover.
 */
export default function Reveal({ children, from = 'up', delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Salvaguarda: si el navegador no soporta IntersectionObserver, mostrar directo
    if (typeof IntersectionObserver === 'undefined') {
      const id = setTimeout(() => setIsVisible(true), 0);
      return () => clearTimeout(id);
    }

    const fallback = setTimeout(() => setIsVisible(true), 1200);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          clearTimeout(fallback);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );

    observer.observe(node);
    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${OFFSETS[from]}`} ${className}`}
      style={{ transitionDelay: isVisible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}
