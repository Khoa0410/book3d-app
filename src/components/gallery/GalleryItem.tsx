"use client";

import { MediaItem } from "@/lib/data";
import Image from "next/image";
import { useState } from "react";

interface GalleryItemProps {
  item: MediaItem;
  style: React.CSSProperties;
  isActive: boolean;
  // isLoaded không cần truyền từ ngoài nữa
}

export function GalleryItem({ item, style, isActive }: GalleryItemProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const isHidden = style.display === "none";

  return (
    <div
      className="absolute transition-all duration-500 ease-out origin-center"
      style={{
        width: "min(95%, 150vh)",
        maxWidth: "140vw",
        aspectRatio: "36/23",
        ...style,
        ...(isHidden && {
          visibility: "hidden",
          pointerEvents: "none",
          position: "absolute",
          zIndex: -1,
        }),
      }}
    >
      {/* Card Container */}
      <div className="w-full h-full relative rounded-lg overflow-hidden shadow-2xl bg-black border border-white/10">
        {/* Loading Placeholder */}
        {!isLoaded && item.type === "image" && (
          <div className="absolute inset-0 bg-gray-900 animate-pulse flex items-center justify-center z-10">
            <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
          </div>
        )}

        {/* Media Content */}
        {item.type === "video" ? (
          <video
            src={item.url}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            onLoadedData={() => setIsLoaded(true)}
          />
        ) : item.type === "pdf" ? (
          <div className="w-full h-full bg-white flex flex-col items-center justify-center text-rose-600 border-[10px] border-rose-600">
            <span className="text-6xl font-bold">PDF</span>
            <div className="mt-4 w-1/2 h-2 bg-gray-300 rounded" />
            <div className="mt-2 w-1/3 h-2 bg-gray-300 rounded" />
          </div>
        ) : (
          <Image
            src={item.url}
            alt={item.title}
            fill
            sizes="100vw"
            className={`object-cover transition-opacity duration-300 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
            priority={isActive} // Ưu tiên tải ảnh đang active
            // QUAN TRỌNG: unoptimized={true} giữ nguyên file gốc và ICC Profile
            // Giúp hiển thị đúng màu sắc như file gốc
            unoptimized={true}
            onLoad={() => setIsLoaded(true)}
          />
        )}

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-500 pointer-events-none ${
            isActive ? "opacity-0" : "opacity-40"
          }`}
        />
      </div>

      {/* Reflection Effect */}
      {!isHidden && (
        <div
          className="absolute top-full left-0 w-full h-full opacity-30 pointer-events-none"
          style={{
            transform: "scaleY(-1) translateY(-10px)",
            maskImage: "linear-gradient(transparent, transparent 60%, black)",
            WebkitMaskImage:
              "linear-gradient(transparent, transparent 60%, black)",
          }}
        >
          {item.type === "image" && (
            <Image
              src={item.url}
              alt=""
              fill
              sizes="100vw"
              className="object-cover rounded-lg blur-[2px]"
              // unoptimized={true} // Đồng bộ với ảnh chính
            />
          )}
        </div>
      )}
    </div>
  );
}
