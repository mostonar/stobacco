import { useState, useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { initDbService, getStartDateFromDB } from '../services/configService';

// 스플래시 화면 유지 (로딩 될 때까지)
SplashScreen.preventAutoHideAsync();

export const useAppInit = () => {
  const [isReady, setIsReady] = useState(false);
  const [startDate, setStartDate] = useState<number | null>(null);

  useEffect(() => {
    const prepare = async () => {
      try {
        // 1. DB 테이블 생성 및 초기화
        await initDbService();

        // 2. 시작 날짜 가져오기
        const date = await getStartDateFromDB();
        setStartDate(date);

      } catch (e) {
        console.warn('초기화 중 에러 발생:', e);
      } finally {
        // 3. 로딩 끝
        setIsReady(true);
        await SplashScreen.hideAsync();
      }
    };

    prepare();
  }, []);

  return { isReady, startDate };
};