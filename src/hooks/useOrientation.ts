'use client';

import { useState, useEffect } from 'react';

interface OrientationState {
  shouldRotate: boolean; // width < height -> cần xoay 90°
  screenWidth: number;
  screenHeight: number;
}

export function useOrientation(): OrientationState {
  const [orientation, setOrientation] = useState<OrientationState>({
    shouldRotate: false,
    screenWidth: 0,
    screenHeight: 0,
  });

  useEffect(() => {
    const checkOrientation = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // Nếu width < height -> màn hình dọc -> cần xoay 90°
      const shouldRotate = width < height;

      setOrientation({
        shouldRotate,
        screenWidth: width,
        screenHeight: height,
      });
    };

    checkOrientation();

    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);

    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  return orientation;
}