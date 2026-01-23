import { View } from 'react-native';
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
    <View className="absolute bottom-10 z-20 w-full items-center">
      <View className="flex-row gap-4">
        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full border-white/10 bg-white/5"
          onPress={onPrev}>
          <ArrowLeft size={20} color="white" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12 rounded-full border-white/10 bg-white/5"
          onPress={onNext}>
          <ArrowRight size={20} color="white" />
        </Button>
      </View>
    </View>
  );
}
