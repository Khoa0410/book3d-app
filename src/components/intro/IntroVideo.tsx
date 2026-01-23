// IntroVideo.tsx - Dùng expo-video thay vì expo-av
import { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';

interface IntroVideoProps {
  onComplete: () => void;
}

export function IntroVideo({ onComplete }: IntroVideoProps) {
  const [isExiting, setIsExiting] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const videoFadeAnim = useRef(new Animated.Value(0)).current; // Fade in video: 0→1
  const containerFadeAnim = useRef(new Animated.Value(1)).current; // Fade out container: 1→0
  const loadingFadeAnim = useRef(new Animated.Value(1)).current; // Fade out loading: 1→0

  const player = useVideoPlayer(
    require('../../../assets/images/Video/Miko.mp4'),
    (player: { loop: boolean; muted: boolean }) => {
      player.loop = false;
      player.muted = false;
    }
  );

  // Đợi video ready trước khi play
  useEffect(() => {
    const statusListener = player.addListener('statusChange', (status) => {
      // Khi video đã load đủ để play
      if (status.status === 'readyToPlay' && !isVideoReady) {
        setIsVideoReady(true);

        // Fade out loading, fade in video
        Animated.parallel([
          Animated.timing(loadingFadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(videoFadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start(() => {
          // Bắt đầu play video sau khi fade in xong
          player.play();
        });
      }
    });

    return () => {
      statusListener.remove();
    };
  }, [player, isVideoReady]);

  // Handle video end
  const handleEnded = () => {
    if (isExiting) return;
    setIsExiting(true);

    // Animate fade out toàn bộ container
    Animated.timing(containerFadeAnim, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      onComplete();
    });
  };

  // Listen for video end
  useEffect(() => {
    // Cách 1: Dùng playToEnd (Chuẩn nhất nếu thư viện hỗ trợ)
    const endListener = player.addListener('playToEnd', () => {
      handleEnded();
    });

    return () => {
      endListener.remove();
    };
  }, [player]);

  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        {
          backgroundColor: 'black',
          zIndex: 100,
          opacity: containerFadeAnim, // Fade out toàn bộ khi exit
          justifyContent: 'center',
          alignItems: 'center',
        },
      ]}
      pointerEvents={isExiting ? 'none' : 'auto'}>
      {/* Loading Spinner - hiển thị khi video chưa ready */}
      <Animated.View
        style={{
          ...StyleSheet.absoluteFillObject,
          justifyContent: 'center',
          alignItems: 'center',
          opacity: loadingFadeAnim,
          zIndex: 2,
        }}>
        <ActivityIndicator size="large" color="#ffffff" />
        <Text style={{ color: 'white', marginTop: 16, fontSize: 14 }}>Loading video...</Text>
      </Animated.View>

      {/* Video View - fade in khi ready */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: videoFadeAnim }]}>
        <VideoView
          player={player}
          style={StyleSheet.absoluteFill}
          nativeControls={false}
          contentFit="cover"
        />
      </Animated.View>

      {/* Skip Button - chỉ hiển thị khi video đã ready */}
      {isVideoReady && (
        <TouchableOpacity
          onPress={handleEnded}
          style={{
            position: 'absolute',
            bottom: 32,
            right: 32,
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(255, 255, 255, 0.5)',
            paddingBottom: 4,
            zIndex: 3,
          }}>
          <Text
            style={{
              color: 'rgba(255, 255, 255, 0.5)',
              fontSize: 12,
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}>
            Skip Intro
          </Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
}
