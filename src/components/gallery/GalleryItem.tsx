import { View, Image, Text, useWindowDimensions, ActivityIndicator } from 'react-native';
import { MediaItem } from '@/lib/data';
import { useState } from 'react';

interface GalleryItemProps {
  item: MediaItem;
  style: any;
  isActive: boolean;
  // isLoaded không cần truyền từ ngoài nữa
}

export function GalleryItem({ item, style, isActive }: GalleryItemProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  // Convert dimensions
  // width: "min(95%, 150vh)" -> JS calc
  const calculatedWidth = Math.min(windowWidth * 0.95, windowHeight * 1.5);

  const isHidden = style.display === 'none';

  const containerStyle = {
    width: calculatedWidth,
    maxWidth: windowWidth * 1.4,
    aspectRatio: 36 / 23,
    ...style,
    ...(isHidden && {
      opacity: 0,
      zIndex: -1,
    }),
  };

  return (
    <View
      className="absolute items-center justify-center"
      style={containerStyle}
      pointerEvents={isHidden ? 'none' : 'auto'}>
      {/* Card Container */}
      <View className="relative h-full w-full overflow-hidden rounded-lg border border-white/10 bg-black">
        {/* Loading Placeholder */}
        {!isLoaded && item.type === 'image' && (
          <View className="absolute inset-0 z-10 flex items-center justify-center bg-gray-900">
            <ActivityIndicator size="large" color="#ffffff" />
          </View>
        )}

        {/* Media Content */}
        {item.type === 'video' ? (
          <View className="h-full w-full items-center justify-center bg-gray-800">
            {/* Placeholder for video */}
            <Text className="font-bold text-white">Video Placeholder</Text>
            <Text className="px-4 text-center text-xs text-gray-400">
              Video playback requires expo-av
            </Text>
          </View>
        ) : item.type === 'pdf' ? (
          <View className="flex h-full w-full flex-col items-center justify-center border-[10px] border-rose-600 bg-white">
            <Text className="text-6xl font-bold text-rose-600">PDF</Text>
            <View className="mt-4 h-2 w-1/2 rounded bg-gray-300" />
            <View className="mt-2 h-2 w-1/3 rounded bg-gray-300" />
          </View>
        ) : (
          <Image
            source={typeof item.url === 'number' ? item.url : { uri: item.url }}
            alt={item.title}
            className={`h-full w-full ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            // priority={isActive} // Not directly supported in RN Image
            resizeMode="cover"
            onLoadEnd={() => setIsLoaded(true)}
          />
        )}

        {/* Overlay */}
        <View
          className={`absolute inset-0 bg-black ${isActive ? 'opacity-0' : 'opacity-40'}`}
          pointerEvents="none"
        />

        {/* Reflection Effect */}
        {!isHidden && (
          <View
            className="absolute left-0 top-full h-full w-full opacity-30"
            pointerEvents="none"
            style={{
              transform: [{ scaleY: -1 }, { translateY: -10 }],
            }}>
            {item.type === 'image' && (
              <View className="h-full w-full">
                <Image
                  source={typeof item.url === 'number' ? item.url : { uri: item.url }}
                  className="h-full w-full rounded-lg"
                  resizeMode="cover"
                  blurRadius={2} // blur effect
                />
                {/* Gradient mask simulation */}
                <View className="absolute inset-0 bg-black/50" />
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
}
