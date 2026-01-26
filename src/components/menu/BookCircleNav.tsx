import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { Book } from '@/lib/data';
import { BookOpen } from 'lucide-react-native';

interface BookCircleNavProps {
  books: Book[];
  activeBook: Book;
  circleSize: number;
  onBookSelect: (book: Book) => void;
  onActionClick: () => void;
}

export function BookCircleNav({
  books,
  activeBook,
  circleSize,
  onBookSelect,
  onActionClick,
}: BookCircleNavProps) {
  const radius = circleSize / 2;

  // Calculate button positions on the left arc
  const getBookButtonPosition = (index: number, total: number) => {
    // Spread buttons on left arc from 225° to 135° (90° arc on the left)
    const startAngle = 210;
    const endAngle = 150;
    const angleRange = endAngle - startAngle;
    const angleStep = angleRange / (total - 1 || 1);
    const angle = startAngle + index * angleStep;
    const angleRad = (angle * Math.PI) / 180;

    // React Native coordinate system: 0,0 is top-left.
    // 50 + ... means 50% + ...
    // Using pixel values directly often simpler
    return {
      x: circleSize / 2 + Math.cos(angleRad) * radius,
      y: circleSize / 2 + Math.sin(angleRad) * radius,
      angle,
    };
  };

  // Calculate action button position on the right
  const getActionButtonPosition = () => {
    const angle = 45; // Bottom-right position
    const angleRad = (angle * Math.PI) / 180;
    return {
      x: circleSize / 2 + Math.cos(angleRad) * radius,
      y: circleSize / 2 + Math.sin(angleRad) * radius,
    };
  };

  const actionPos = getActionButtonPosition();

  // Responsive button sizes
  const buttonSize = Math.max(50, Math.min(70, circleSize / 8));

  return (
    <View
      className="relative items-center justify-center"
      style={{
        width: circleSize,
        height: circleSize,
      }}>
      {/* Decorative Circle Border */}
      <View
        className="absolute rounded-full border-2 border-white/10"
        style={{
          width: circleSize,
          height: circleSize,
          borderRadius: circleSize / 2,
        }}
        pointerEvents="none"
      />

      {/* Book List Buttons - Left Arc */}
      {books.map((book, index) => {
        const pos = getBookButtonPosition(index, books.length);
        const isActive = activeBook.id === book.id;

        return (
          <TouchableOpacity
            key={book.id}
            onPress={() => onBookSelect(book)}
            className={`absolute items-center justify-center rounded-full border-2 ${
              isActive ? 'border-white' : 'border-white/30'
            }`}
            style={{
              position: 'absolute',
              width: buttonSize,
              height: buttonSize,
              left: pos.x - buttonSize / 2,
              top: pos.y - buttonSize / 2,
              transform: [{ scale: isActive ? 1.2 : 1 }], // Simple scale
              overflow: 'hidden',
            }}>
            {/* Hình ảnh thu nhỏ của bìa sách */}
            <Image
              source={typeof book.cover === 'number' ? book.cover : { uri: book.cover }}
              resizeMode="cover"
              className="h-full w-full opacity-90"
              blurRadius={isActive ? 0 : 2} // Chỉ làm mờ khi không active
              style={{ transform: [{ scale: 2.2 }] }}
            />

            {/* Overlay tối đè lên */}
            {!isActive && <View className="absolute inset-0 bg-black/40" />}
          </TouchableOpacity>
        );
      })}

      {/* Action Button - Open Book */}
      <TouchableOpacity
        onPress={onActionClick}
        className="absolute z-50 flex items-center justify-center rounded-full bg-white"
        style={{
          width: buttonSize,
          height: buttonSize,
          left: actionPos.x - buttonSize / 2,
          top: actionPos.y - buttonSize / 2,
        }}>
        <BookOpen size={32} color="black" strokeWidth={1.5} />
      </TouchableOpacity>
    </View>
  );
}
