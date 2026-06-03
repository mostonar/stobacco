import { createContext, useContext } from "react";

export interface TotalSummary {
  selectedDate: Date;
  totalGabby: number;
  diffTime: number;
}
export interface TargetDateSummary {
  startDate: Date;
  endDate: Date;
  totalGabby: number;
  diffTime: number;
}
export interface TargetPeriodSummary {
  selectedDate: Date;
  year: { totalGabby: number; diffTime: number };
  month: { totalGabby: number; diffTime: number };
  day: { totalGabby: number; diffTime: number };
}

// Context 생성
export const totalSummary = createContext<TotalSummary | null>(null);
export const targetDateSummary = createContext<TargetDateSummary | null>(null);
export const targetPeriodSummary = createContext<TargetPeriodSummary | null>(
  null,
);

export const useTotalSummary = () => useContext(totalSummary) as TotalSummary;
export const useTargetDateSummary = () =>
  useContext(targetDateSummary) as TargetDateSummary;
export const useTargetPeriodSummary = () =>
  useContext(targetPeriodSummary) as TargetPeriodSummary;
