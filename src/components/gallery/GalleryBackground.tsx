import { View, Image, ImageSourcePropType } from 'react-native';

interface GalleryBackgroundProps {
  imageSrc: string | ImageSourcePropType;
  overlayOpacity?: number;
}

export function GalleryBackground({ imageSrc, overlayOpacity = 0.7 }: GalleryBackgroundProps) {
  // Support both remote URLs (string) and local assets (require/ImageSourcePropType)
  const source = typeof imageSrc === 'string' ? { uri: imageSrc } : imageSrc;

  return (
    <View className="absolute inset-0 z-0">
      <Image source={source} alt="Background" className="h-full w-full" resizeMode="cover" />
      <View className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity }} />
    </View>
  );
}
