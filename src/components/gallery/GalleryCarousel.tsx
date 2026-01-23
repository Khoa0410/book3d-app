'use client';

import { View } from 'react-native';
import { GalleryItem } from './GalleryItem';
import { MediaItem } from '@/lib/data';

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

    if (!shouldRender) return { display: 'none' as const };

    // React Native không hỗ trợ translateZ hoặc rotateY trong transform
    // Chúng ta sẽ dùng translateX và scale để tạo hiệu ứng tương tự
    const translateXValue = offset * 60; // Số % -> chuyển sang pixel trong GalleryItem nếu cần, hoặc giữ %
    const opacity = isVisible ? (isActive ? 1 : 0.6) : 0;
    const zIndex = isActive ? 20 : 10;
    const scale = isActive ? 1 : 0.8;

    return {
      // Trong React Native, translateX phải là số (pixel), không phải string %
      // Tuy nhiên, nếu bạn muốn dùng %, hãy tính toán trong GalleryItem dựa trên width
      // Ở đây tôi sẽ để translateX là số pixel tương đối
      transform: [
        { translateX: translateXValue }, // Nếu cần % thì phải tính width * offset trong component
        { scale },
      ],
      opacity,
      zIndex,
    };
  };

  return (
    <View
      // Bỏ className nếu gây lỗi NativeWind, dùng style thuần
      style={{
        position: 'relative',
        zIndex: 10,
        height: '60%', // 60vh ~ 60% of screen height
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      pointerEvents="box-none">
      {items.map((item, index) => {
        const style = getItemStyle(index);
        const isActive = index === activeIndex;

        return <GalleryItem key={item.id} item={item} style={style as any} isActive={isActive} />;
      })}
    </View>
  );
}
