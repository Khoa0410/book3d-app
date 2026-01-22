"use client";

import { GalleryItem } from "./GalleryItem";
import { MediaItem } from "@/lib/data";

interface GalleryCarouselProps {
  items: MediaItem[];
  activeIndex: number;
}

export function GalleryCarousel({ items, activeIndex }: GalleryCarouselProps) {
  const getItemStyle = (index: number) => {
    const total = items.length;

    let offset = index - activeIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const isActive = offset === 0;

    // Mở rộng phạm vi render lên 2 để preload ảnh
    const shouldRender = Math.abs(offset) <= 2;

    // Chỉ hiển thị (visible) các ảnh trong phạm vi 1
    const isVisible = Math.abs(offset) <= 1;

    // if (!isVisible) return { display: "none" as const };
    if (!shouldRender) return { display: "none" as const };

    const translateX = offset * 60;
    const translateZ = isActive ? 0 : -300;
    const rotateY = isActive ? 0 : offset < 0 ? 45 : -45;
    // Nếu không nằm trong vùng nhìn thấy (tức là ở vị trí -2 hoặc 2), set opacity về 0
    const opacity = isVisible ? (isActive ? 1 : 0.6) : 0;
    const zIndex = isActive ? 20 : 10;
    const scale = isActive ? 1 : 0.8;

    return {
      transform: `perspective(1000px) translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex,
      pointerEvents: (isVisible
        ? "auto"
        : "none") as React.CSSProperties["pointerEvents"],
    };
  };

  return (
    <div className="relative z-10 w-full max-w-[1200px] h-[60vh] flex items-center justify-center">
      {items.map((item, index) => {
        const style = getItemStyle(index);
        const isActive = index === activeIndex;

        return (
          <GalleryItem
            key={item.id}
            item={item}
            style={style}
            isActive={isActive}
          />
        );
      })}
    </div>
  );
}
