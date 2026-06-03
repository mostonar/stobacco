import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

// 우리가 만든 모듈 import
import { useAppInit } from '@/hooks/useAppInit';
import { StartDateContext } from '@/context/StartDateContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  
  // 1. 훅 하나로 초기화 끝! (DB생성, 데이터로드, 스플래시 처리 등)
  const { isReady, startDate } = useAppInit();

  // 2. 로딩 중이면 아무것도 안 그림 (스플래시 화면이 떠 있음)
  if (!isReady) {
    return null;
  }

  // 3. 로딩 완료: Context Provider로 감싸서 앱 시작
  return (
    <StartDateContext.Provider value={startDate}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </StartDateContext.Provider>
  );
}