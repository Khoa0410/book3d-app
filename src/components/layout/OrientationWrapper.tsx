'use client';

import { useOrientation } from '@/hooks/useOrientation';
import { RotateCw } from 'lucide-react-native';

interface OrientationWrapperProps {
  children: React.ReactNode;
}

export function OrientationWrapper({ children }: OrientationWrapperProps) {
  const { shouldRotate, screenWidth, screenHeight } = useOrientation();

  if (shouldRotate) {
    return (
      <div className="fixed inset-0 overflow-hidden bg-zinc-950">
        {/* Container xoay 90° - sử dụng toàn bộ không gian */}
        <div
          className="absolute origin-center"
          style={{
            width: `${screenHeight}px`,
            height: `${screenWidth}px`,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%) rotate(90deg)',
          }}>
          <div className="flex h-full w-full items-center justify-center">{children}</div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
