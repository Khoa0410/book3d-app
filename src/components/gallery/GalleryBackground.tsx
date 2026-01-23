import { View, Image } from 'react-native';

interface GalleryBackgroundProps {
  imageSrc: string;
  overlayOpacity?: number;
}

export function GalleryBackground({ imageSrc, overlayOpacity = 0.7 }: GalleryBackgroundProps) {
  return (
    <View className="absolute inset-0 z-0">
      <Image
        source={{ uri: imageSrc }}
        alt="Background"
        className="h-full w-full"
        resizeMode="cover"
      />
      <View className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity }} />
    </View>
  );
}
