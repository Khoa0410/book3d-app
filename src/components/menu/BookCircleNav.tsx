'use client';

import { Book } from '@/lib/data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react-native';
import { cn } from '@/lib/utils';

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

    return {
      x: 50 + (Math.cos(angleRad) * radius * 100) / circleSize,
      y: 50 + (Math.sin(angleRad) * radius * 100) / circleSize,
      angle,
    };
  };

  // Calculate action button position on the right
  const getActionButtonPosition = () => {
    const angle = 45; // Bottom-right position
    const angleRad = (angle * Math.PI) / 180;
    return {
      x: 50 + (Math.cos(angleRad) * radius * 100) / circleSize,
      y: 50 + (Math.sin(angleRad) * radius * 100) / circleSize,
    };
  };

  const actionPos = getActionButtonPosition();

  // Responsive button sizes
  const buttonSize = Math.max(60, Math.min(80, circleSize / 8));

  return (
    <div
      className="relative"
      style={{
        width: `${circleSize}px`,
        height: `${circleSize}px`,
      }}>
      {/* Decorative Circle Border */}
      <div
        className="pointer-events-none absolute rounded-full border-2 border-white/10"
        style={{
          width: '100%',
          height: '100%',
          left: '0',
          top: '0',
        }}
      />

      {/* Book List Buttons - Left Arc */}
      {books.map((book, index) => {
        const pos = getBookButtonPosition(index, books.length);
        return (
          <button
            key={book.id}
            onClick={() => onBookSelect(book)}
            className={cn(
              'group absolute rounded-full transition-all duration-500',
              'flex items-center justify-center',
              activeBook.id === book.id
                ? 'z-20 scale-110 bg-white shadow-[0_0_30px_rgba(255,255,255,0.5)]'
                : 'z-40 border-2 border-white/30 bg-white/20 backdrop-blur-md hover:bg-white/40'
            )}
            style={{
              width: `${buttonSize}px`,
              height: `${buttonSize}px`,
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: 'translate(-50%, -50%)',
            }}>
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <div
                style={{
                  width: buttonSize * 2.5, // phóng to hơn button
                  height: buttonSize * 2,
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                }}>
                <Image
                  src={book.cover}
                  alt={book.title}
                  fill
                  className="object-cover"
                  sizes={`${buttonSize}px`}
                />
              </div>
              <div
                className={cn(
                  'absolute inset-0 transition-opacity',
                  activeBook.id === book.id ? 'bg-black/0' : 'bg-black/40 group-hover:bg-black/20'
                )}
              />
            </div>
          </button>
        );
      })}

      {/* Action Button - Right side */}
      <div
        className="absolute z-40"
        style={{
          left: `${actionPos.x}%`,
          top: `${actionPos.y}%`,
          transform: 'translate(-50%, -50%)',
        }}>
        <Button
          size="lg"
          className="rounded-full bg-white p-0 text-black shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all hover:scale-110 hover:bg-white/90"
          style={{
            width: `${buttonSize}px`,
            height: `${buttonSize}px`,
          }}
          onClick={onActionClick}>
          <BookOpen
            className="transition-all"
            style={{
              width: `${buttonSize * 0.4}px`,
              height: `${buttonSize * 0.4}px`,
            }}
          />
        </Button>
      </div>
    </div>
  );
}
