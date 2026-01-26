import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useGallery } from '@/hooks/useGallery';
import { useSwipe } from '@/hooks/useSwipe';
import { useSound } from '@/hooks/useSound';
import { BOOKS, Book } from '@/lib/data';

import { GalleryBackground } from '@/components/gallery/GalleryBackground';
import { GalleryCarousel } from '@/components/gallery/GalleryCarousel';
import { IntroVideo } from '@/components/intro/IntroVideo';
import { BookMenu } from '@/components/menu/BookMenu';

type AppState = 'intro' | 'menu' | 'gallery';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('intro');
  const [selectedBook, setSelectedBook] = useState<Book>(BOOKS[0]);

  // Initialize gallery with the selected book's items
  const { activeIndex, next, prev, setActiveIndex } = useGallery(selectedBook.items.length);

  // Setup sound effect
  // Note: Sound path handling in RN requires require() or full format support.
  // Passing a string path like page-flip.mp3 won't work directly with Audio.Sound.createAsync(require(...)) dynamically easily.
  const playFlipSound = useSound('page-flip.mp3');

  // Wrapper functions to play sound + navigate
  const handleNext = () => {
    if (next()) {
      playFlipSound();
    }
  };

  const handlePrev = () => {
    if (prev()) {
      playFlipSound();
    }
  };

  const panResponder = useSwipe({
    onSwipeLeft: handleNext,
    onSwipeRight: handlePrev,
  });

  const handleBookSelect = (book: Book) => {
    setSelectedBook(book);
    setActiveIndex(0); // Reset to first page
    setAppState('gallery');
  };

  const handleBackToMenu = () => {
    setAppState('menu');
  };

  return (
    <View
      className="relative h-full w-full flex-1 items-center justify-center bg-zinc-950"
      {...(appState === 'gallery' ? panResponder.panHandlers : {})}>
      {/* State 1: Intro Video */}
      {appState === 'intro' && <IntroVideo onComplete={() => setAppState('menu')} />}

      {/* State 2: Book Menu */}
      {appState === 'menu' && <BookMenu books={BOOKS} onSelect={handleBookSelect} />}

      {/* State 3: Gallery */}
      {appState === 'gallery' && (
        <View className="h-full w-full flex-1 items-center justify-center">
          {/* Layer 1: Background */}
          <GalleryBackground
            imageSrc={require('../../assets/images/Background/Background3.jpg')}
            overlayOpacity={0.7}
          />

          {/* Layer 2: Carousel */}
          <GalleryCarousel items={selectedBook.items} activeIndex={activeIndex} />
        </View>
      )}
    </View>
  );
}
