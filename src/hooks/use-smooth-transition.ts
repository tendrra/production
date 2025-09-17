import { useState, useEffect } from 'react';

export function useSmoothTransition(isActive: boolean, duration = 300) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isActive) {
      setIsAnimating(true);
      setTimeout(() => setIsVisible(true), 50);
    } else {
      setIsVisible(false);
      setTimeout(() => setIsAnimating(false), duration);
    }
  }, [isActive, duration]);

  return { isVisible, isAnimating };
}