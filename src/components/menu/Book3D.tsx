import { View, Image, StyleSheet } from 'react-native';
import { Book } from '@/lib/data';

interface Book3DProps {
  book: Book;
  circleSize: number;
}

export function Book3D({ book, circleSize }: Book3DProps) {
  const aspectRatio = 2480 / 3508; // width / height
  const bookHeight = circleSize * 1.2; // Scale down a bit for mobile
  const bookWidth = bookHeight * aspectRatio;

  return (
    <View
      className="absolute inset-0 z-30 items-center justify-center"
      pointerEvents="none" // Allow touch through to menu items underneath if necessary, BUT image needs to be visible
      // Actually the original had pointer-events-none on container and auto on image.
    >
      <View
        style={{
          width: bookWidth,
          height: bookHeight,
          justifyContent: 'center',
          alignItems: 'center',
        }}
        pointerEvents="auto">
        <Image
          source={typeof book.cover === 'number' ? book.cover : { uri: book.cover }}
          alt={book.title}
          style={{
            width: bookWidth,
            height: bookHeight,
            borderRadius: 12,
          }}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}
