import { useWindowDimensions } from 'react-native';

interface OrientationState {
  shouldRotate: boolean; // width < height -> cần xoay 90°
  screenWidth: number;
  screenHeight: number;
}

export function useOrientation(): OrientationState {
  const { width, height } = useWindowDimensions();

  // Nếu width < height -> màn hình dọc -> cần xoay 90°
  const shouldRotate = width < height;

  return {
    shouldRotate,
    screenWidth: width,
    screenHeight: height,
  };
}
