"use client";

import { useCallback } from "react";

export function useSound(path: string, volume = 0.5) {
  const play = useCallback(() => {
    const audio = new Audio(path);
    audio.volume = volume;
    audio.play().catch((error) => {
      // Bỏ qua lỗi nếu trình duyệt chặn auto-play hoặc chưa có tương tác
      console.error("Audio play failed", error);
    });
  }, [path, volume]);

  return play;
}
