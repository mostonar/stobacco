import { DatePropSecond, DatePropThird } from "@/app/(tabs)/summary";
import { useCallback, useEffect, useState } from "react";
import { useStartDate } from "../context/StartDateContext";
import { db } from "../services/configService";
import { getAllParts, insertRecord } from "../services/recordService";

export interface TimeStampProp {
  startDate: number;
  endDate: number;
}

export interface SummaryContextValue {
  summaryFirst: SummaryFirstState;
  summarySecond: SummarySecondState;
  summaryThird: SummaryThirdState;
  loading?: boolean;
  addRecord: (gabby: number) => Promise<void>;
  refreshSecondSummary: (datePropSecond: DatePropSecond) => Promise<void>;
  refreshThirdSummary: (datePropThird: DatePropThird) => Promise<void>;
  refresh?: () => Promise<void>;
}

// ⭐ 커스텀 훅 함수 (이름은 반드시 use... 로 시작해야 함)
export const useStobaccoDB = () => {
  const initialTimeStamp = useStartDate();
  const [summaryFirst, setSummaryFirst] = useState<SummaryFirstState>({
    selectedDate: new Date(),
    totalGabby: 0,
    diffTime: 0,
  });
  const [summarySecond, setSummarySecond] = useState<SummarySecondState>({
    startDate: new Date(),
    endDate: new Date(),
    totalGabby: 0,
    diffTime: 0,
  });
  const [summaryThird, setSummaryThird] = useState<SummaryThirdState>({
    selectedDate: new Date(),
    year: { totalGabby: 0, diffTime: 0 },
    month: { totalGabby: 0, diffTime: 0 },
    day: { totalGabby: 0, diffTime: 0 },
  });
  const [loading, setLoading] = useState(false);

  // 1. 목록 불러오기 로직
  // useCallback: 불필요한 함수 재생성 방지 (최적화)
  const refreshSummarys = useCallback(async () => {
    setLoading(true);

    //////////////////////////////// 데이터 바꿔줄 객체 준비 단계 ////////////////////////////////
    const newSummaryFirst = {
      selectedDate: new Date(),
    } as SummaryFirstState;
    const newSummarySecond = {
      startDate: summarySecond.startDate,
      endDate: summarySecond.endDate,
    } as SummarySecondState;
    const newSummaryThird = {
      selectedDate: summaryThird.selectedDate,
      year: { totalGabby: 0, diffTime: 0 },
      month: { totalGabby: 0, diffTime: 0 },
      day: { totalGabby: 0, diffTime: 0 },
    } as SummaryThirdState;

    //////////////////////////////// timestamp 변환 + 저장 단계 ////////////////////////////////

    const times = [] as TimeStampProp[];

    // first summary
    let timeStamp = new Date().getTime();
    newSummaryFirst.diffTime = timeStamp - (initialTimeStamp || timeStamp);
    times.push({
      startDate: initialTimeStamp || timeStamp,
      endDate: timeStamp,
    });

    // second summary

    timeStamp = new Date(
      summarySecond.endDate.getFullYear(),
      summarySecond.endDate.getMonth(),
      summarySecond.endDate.getDate() + 1,
    ).getTime();
    newSummarySecond.diffTime = timeStamp - summarySecond.startDate.getTime();
    times.push({
      startDate: summarySecond.startDate.getTime(),
      endDate: timeStamp,
    });

    // third summary
    const selected = summaryThird.selectedDate;

    // 1. 기본 단위 변수화
    const y = selected.getFullYear();
    const m = selected.getMonth();
    const d = selected.getDate();

    // 2. 재사용될 Date 타임스탬프 계산 (가독성을 위해 함수화하거나 변수에 할당)
    const yearStart = new Date(y, 0, 1).getTime();
    const yearNext = new Date(y + 1, 0, 1).getTime();

    const monthStart = new Date(y, m, 1).getTime();
    const monthNext = new Date(y, m + 1, 1).getTime();

    const dayStart = new Date(y, m, d).getTime();
    const dayNext = new Date(y, m, d + 1).getTime();

    // 3. diffTime 할당
    newSummaryThird.year.diffTime = yearNext - yearStart;
    newSummaryThird.month.diffTime = monthNext - monthStart;
    newSummaryThird.day.diffTime = dayNext - dayStart;

    // 4. times 배열에 푸시 (계산해둔 변수 재활용)
    times.push({ startDate: yearStart, endDate: yearNext });
    times.push({ startDate: monthStart, endDate: monthNext });
    times.push({ startDate: dayStart, endDate: dayNext });

    try {
      const gabbys = await getAllParts(times);
      newSummaryFirst.totalGabby = gabbys[0];
      newSummarySecond.totalGabby = gabbys[1];
      newSummaryThird.year.totalGabby = gabbys[2];
      newSummaryThird.month.totalGabby = gabbys[3];
      newSummaryThird.day.totalGabby = gabbys[4];

      setSummaryFirst(newSummaryFirst);
      setSummarySecond(newSummarySecond);
      setSummaryThird(newSummaryThird);
    } catch (error) {
      console.error("목록 로딩 실패:", error);
    } finally {
      setLoading(false);
    }
  }, [db]);

  // 앱 켜지면 자동으로 불러오기
  useEffect(() => {
    refreshSummarys();
  }, [refreshSummarys]);

  // 2. 저장 로직
  const addRecord = async (gabby: number) => {
    const now = Date.now();
    try {
      await insertRecord(gabby, now);
    } catch (error) {
      console.error("레코드 저장 실패:", error);
      return;
    }
    await refreshSummarys(); // 저장 후 목록 갱신까지 자동으로 처리
    return;
  };

  const refreshThirdSummary = async (datePropThird: DatePropThird) => {
    await refreshSummarys();
  };

  const refreshSecondSummary = async (datePropSecond: DatePropSecond) => {
    await refreshSummarys();
  };

  // 화면에서 쓸 함수와 변수들만 "리턴"해줍니다. (캡슐화)
  return {
    summaryFirst, // 데이터 목록
    summarySecond,
    summaryThird,
    loading, // 로딩 중인지 여부
    addRecord, // 저장 함수
    refreshSummarys, // (필요하면) 수동 새로고침 함수
    refreshThirdSummary,
    refreshSecondSummary,
  };
};
