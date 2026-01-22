interface GalleryBackgroundProps {
  imageSrc: string;
  overlayOpacity?: number;
}

export function GalleryBackground({ 
  imageSrc, 
  overlayOpacity = 0.7 
}: GalleryBackgroundProps) {
  return (
    <div className="absolute inset-0 z-0 select-none">
      <img 
        src={imageSrc}
        alt="Background"
        className="w-full h-full object-cover"
      />
      <div 
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />
    </div>
  );
}