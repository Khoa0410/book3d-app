import { View, useWindowDimensions } from 'react-native';
import { Book } from '@/lib/data';
import { useState, useEffect } from 'react';
import { BookCircleNav } from './BookCircleNav';
import { Book3D } from './Book3D';
import { GalleryBackground } from '@/components/gallery/GalleryBackground';

interface BookMenuProps {
  books: Book[];
  onSelect: (book: Book) => void;
}

export function BookMenu({ books, onSelect }: BookMenuProps) {
  const [activeBook, setActiveBook] = useState<Book>(books[0]);
  const [circleSize, setCircleSize] = useState(0);
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  // Calculate circle size based on viewport
  useEffect(() => {
    const updateCircleSize = () => {
      const minDimension = Math.min(windowWidth, windowHeight);
      // Circle diameter = 90% of the smaller dimension for better fit
      const diameter = Math.floor(minDimension * 0.9);
      setCircleSize(diameter);
    };

    updateCircleSize();
  }, [windowWidth, windowHeight]);

  const handleBookSelect = (book: Book) => {
    setActiveBook(book);
  };

  const handleActionClick = () => {
    onSelect(activeBook);
  };

  return (
    <View className="relative h-full w-full overflow-hidden bg-black">
      {/* Lớp 1: Background - Giống app/page.tsx */}
      <GalleryBackground
        // Ensure path is resolvable in RN (might need require() or remote URL)
        // If it's a local file, using require is safer, but GalleryBackground expects string uri currently.
        // Assuming GalleryBackground handles uri string correctly.
        imageSrc="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2730&auto=format&fit=crop"
        overlayOpacity={0.7}
      />

      {/* Lớp 2: BookCircleNav - Navigation */}
      <View
        className="absolute inset-0 z-40 items-center justify-center"
        pointerEvents="box-none" // Important: allow touches to pass through empty areas
      >
        <View className="h-full w-full items-center justify-center" pointerEvents="box-none">
          <BookCircleNav
            books={books}
            activeBook={activeBook}
            circleSize={circleSize}
            onBookSelect={handleBookSelect}
            onActionClick={handleActionClick}
          />
        </View>
      </View>

      {/* Lớp 3: Book3D - Model 3D */}
      <Book3D book={activeBook} circleSize={circleSize} />
    </View>
  );
}
