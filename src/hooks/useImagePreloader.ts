'use client';

import { useEffect, useRef, useState } from 'react';

export function useImagePreloader(
  images: string[],
  activeIndex: number,
  preloadRange: number = 2
) {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const imageCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const loadingQueue = useRef<Set<number>>(new Set());

  useEffect(() => {
    const indicesToLoad: number[] = [];
    
    // Ảnh hiện tại - priority cao nhất
    indicesToLoad.push(activeIndex);
    
    // Ảnh kế tiếp và trước đó (theo thứ tự ưu tiên)
    for (let i = 1; i <= preloadRange; i++) {
      const nextIndex = (activeIndex + i) % images.length;
      const prevIndex = (activeIndex - i + images.length) % images.length;
      indicesToLoad.push(nextIndex);
      indicesToLoad.push(prevIndex);
    }

    // Load ảnh theo thứ tự ưu tiên
    indicesToLoad.forEach((index, priority) => {
      // Bỏ qua nếu đã load hoặc đang load
      if (imageCache.current.has(index) || loadingQueue.current.has(index)) {
        return;
      }

      loadingQueue.current.add(index);
      
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      // Đặt priority dựa trên vị trí trong queue
      if ('fetchPriority' in img) {
        (img as any).fetchPriority = priority === 0 ? 'high' : priority <= 2 ? 'auto' : 'low';
      }
      
      img.onload = () => {
        loadingQueue.current.delete(index);
        imageCache.current.set(index, img);
        
        setLoadedImages((prev) => {
          if (prev.has(index)) return prev;
          const newSet = new Set(prev);
          newSet.add(index);
          return newSet;
        });
      };

      img.onerror = () => {
        loadingQueue.current.delete(index);
        console.error(`Failed to load image at index ${index}: ${images[index]}`);
      };
      
      img.src = images[index];
    });

  }, [activeIndex, images, preloadRange]);

  // Cleanup khi unmount
  useEffect(() => {
    return () => {
      imageCache.current.forEach(img => {
        img.onload = null;
        img.onerror = null;
      });
      imageCache.current.clear();
      loadingQueue.current.clear();
    };
  }, []);

  return loadedImages;
}