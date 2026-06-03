import { createContext, useContext } from 'react';

// Context 생성
export const StartDateContext = createContext<number | null>(null);

// 편하게 쓰기 위한 훅
export const useStartDate = () => useContext(StartDateContext);