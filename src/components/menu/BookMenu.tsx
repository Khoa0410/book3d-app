"use client";

import { Book } from "@/lib/data";
import { useState, useEffect } from "react";
import { BookCircleNav } from "./BookCircleNav";
import { Book3D } from "./Book3D";
import { GalleryBackground } from "@/components/gallery/GalleryBackground";

interface BookMenuProps {
  books: Book[];
  onSelect: (book: Book) => void;
}

export function BookMenu({ books, onSelect }: BookMenuProps) {
  const [activeBook, setActiveBook] = useState<Book>(books[0]);
  const [circleSize, setCircleSize] = useState(0);

  // Calculate circle size based on viewport
  useEffect(() => {
    const updateCircleSize = () => {
      const minDimension = Math.min(window.innerWidth, window.innerHeight);
      // Circle diameter = 90% of the smaller dimension for better fit
      const diameter = Math.floor(minDimension * 0.9);
      setCircleSize(diameter);
    };

    updateCircleSize();
    window.addEventListener("resize", updateCircleSize);
    return () => window.removeEventListener("resize", updateCircleSize);
  }, []);

  const handleBookSelect = (book: Book) => {
    setActiveBook(book);
  };

  const handleActionClick = () => {
    onSelect(activeBook);
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {/* Lớp 1: Background - Giống app/page.tsx */}
      <GalleryBackground
        imageSrc="/images/Background/Background3.jpg"
        overlayOpacity={0.7}
      />

      {/* Lớp 2: BookCircleNav - Navigation */}
      <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
        {/* Bọc BookCircleNav trong div có pointer-events-auto để khôi phục khả năng click cho các nút */}
        {/* Lưu ý: Nếu BookCircleNav phủ toàn màn hình thì nó sẽ chặn xoay sách. 
            Tốt nhất là bên trong BookCircleNav chỉ các nút bấm mới có pointer-events-auto */}
        <div className="w-full h-full flex items-center justify-center [&>*]:pointer-events-auto">
          <BookCircleNav
            books={books}
            activeBook={activeBook}
            circleSize={circleSize}
            onBookSelect={handleBookSelect}
            onActionClick={handleActionClick}
          />
        </div>
      </div>

      {/* Lớp 3: Book3D - Model 3D */}
      {/* Book3D đã có sẵn absolute inset-0 và z-index cao bên trong component */}
      <Book3D book={activeBook} circleSize={circleSize} />
    </div>
  );
}
