"use client";

import Image from "next/image";
import { Book } from "@/lib/data";

interface Book3DProps {
  book: Book;
  circleSize: number;
}

export function Book3D({ book, circleSize }: Book3DProps) {
  const aspectRatio = 2480 / 3508; // width / height
  const bookHeight = circleSize * 1.5;
  const bookWidth = bookHeight * aspectRatio;
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
      <div
        style={{
          width: bookWidth,
          height: bookHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          src={book.cover}
          alt={book.title}
          width={bookWidth}
          height={bookHeight}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            borderRadius: "12px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
            pointerEvents: "auto",
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  );
}
