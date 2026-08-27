import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useEffect, useState } from 'react';

export function RevealWrapper({ 
  children, 
  animation = 'slideUp', 
  delay = 0, 
  className = '', 
  ...props 
}) {
  const { ref, isIntersecting, hasIntersected } = useIntersectionObserver({ triggerOnce: true });
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const shouldAnimate = mounted && (isIntersecting || hasIntersected);

  return (
    <div
      ref={ref}
      className={`reveal reveal--${animation} ${shouldAnimate ? 'is-visible' : ''} ${className}`}
      style={{
        ...props.style,
        animationDelay: `${delay}ms`,
      }}
      {...props}
    >
      {children}
    </div>
  );
}