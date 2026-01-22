'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react-native';
import { useOrientation } from '@/hooks/useOrientation';

interface GalleryControlsProps {
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryControls({ onPrev, onNext }: GalleryControlsProps) {
  const { shouldRotate } = useOrientation();

  if (shouldRotate) {
    return null;
  }

  return (
    <div className="hide-on-touch absolute bottom-10 z-20 flex flex-col items-center gap-6">
      <div className="flex gap-4">
        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/20 hover:text-white"
          onPress={onPrev}>
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/20 hover:text-white"
          onPress={onNext}>
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
