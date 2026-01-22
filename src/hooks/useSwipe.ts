'use client';

import { useEffect, useRef } from 'react';
import { useOrientation } from './useOrientation';

interface UseSwipeProps {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
}

export function useSwipe({ 
  onSwipeLeft, 
  onSwipeRight, 
  threshold = 100
}: UseSwipeProps) {
  const { shouldRotate } = useOrientation();
  const touchStartX = useRef<number>(0);
  const touchStartY = useRef<number>(0);
  const touchEndX = useRef<number>(0);
  const touchEndY = useRef<number>(0);

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      touchEndX.current = e.touches[0].clientX;
      touchEndY.current = e.touches[0].clientY;
      
      const diffX = Math.abs(touchStartX.current - touchEndX.current);
      const diffY = Math.abs(touchStartY.current - touchEndY.current);
      
      if (shouldRotate) {
        // Khi xoay: ngăn pull-to-refresh và scroll ngang
        if (diffY > diffX && diffY > 20) {
          e.preventDefault();
        }
      } else {
        // Khi không xoay: ngăn scroll dọc nếu đang vuốt ngang
        if (diffX > diffY && diffX > 20) {
          e.preventDefault();
        }
      }
    };

    const handleTouchEnd = () => {
      const diffX = touchStartX.current - touchEndX.current;
      const diffY = touchStartY.current - touchEndY.current;

      if (shouldRotate) {
        // Khi xoay: phát hiện vuốt dọc
        if (Math.abs(diffY) > threshold && Math.abs(diffY) > Math.abs(diffX)) {
          if (diffY > 0) {
            onSwipeLeft?.(); // Vuốt lên = next
          } else {
            onSwipeRight?.(); // Vuốt xuống = prev
          }
        }
      } else {
        // Khi không xoay: phát hiện vuốt ngang
        if (Math.abs(diffX) > threshold && Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX > 0) {
            onSwipeLeft?.(); // Vuốt trái = next
          } else {
            onSwipeRight?.(); // Vuốt phải = prev
          }
        }
      }
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onSwipeLeft, onSwipeRight, threshold, shouldRotate]);
}