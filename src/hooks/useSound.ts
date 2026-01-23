import { useCallback, useEffect, useState } from 'react';
import { Audio } from 'expo-av';

export function useSound(path: string, volume = 0.5) {
  const [sound, setSound] = useState<Audio.Sound>();

  useEffect(() => {
    return () => {
      // Unload sound when unmounting
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  const play = useCallback(async () => {
    try {
      // Trong React Native/Expo, path cần được xử lý khác với web (require hoặc uri)
      // Hiện tại giả định path là từ assets online hoặc đã bundle.
      // Tuy nhiên để đơn giản demo, ta sẽ load và play mỗi lần gọi (tối ưu sau)
      // Lưu ý: với require() ta cần map path string sang module ID, điều này khó làm dynamic.
      // Tốt nhất nên truyền module (require('...')) vào hook thay vì string path nếu là local asset.

      // Tạm thời bỏ qua sound thực tế trong demo nếu chưa config assets,
      // hoặc sử dụng Audio.Sound.createAsync nếu có uri remote.

      // Ví dụ placeholder log:
      console.log('Playing sound:', path);

      /* Implementation thực tế nếu import đúng:
      const { sound: newSound } = await Audio.Sound.createAsync(
         require('../../path/to/sound.mp3') // Khó làm dynamic require
      );
      setSound(newSound);
      await newSound.setVolumeAsync(volume);
      await newSound.playAsync();
      */
    } catch (error) {
      console.error('Audio play failed', error);
    }
  }, [path, volume]);

  return play;
}
