import { useState, useCallback, useRef } from 'react';

export function useGallery(totalItems: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  const isAnimating = useRef(false);

  const next = useCallback(() => {
    if (isAnimating.current) return false;
    isAnimating.current = true;

    setActiveIndex((prev) => (prev + 1) % totalItems);

    setTimeout(() => {
      isAnimating.current = false;
    }, 500); // Match transition duration

    return true;
  }, [totalItems]);

  const prev = useCallback(() => {
    if (isAnimating.current) return false;
    isAnimating.current = true;

    setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems);

    setTimeout(() => {
      isAnimating.current = false;
    }, 500); // Match transition duration

    return true;
  }, [totalItems]);

  return { activeIndex, next, prev, setActiveIndex };
}
