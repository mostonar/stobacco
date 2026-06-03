import FirstSummaryView from "@/components/stats/FirstSummary";
import SecondSummaryView from "@/components/stats/SecondSummary";
import ThirdSummaryView from "@/components/stats/ThirdSummary";
import { useSummary } from "@/context/SummaryContext";
import { SummaryContextValue } from "@/hooks/useStobaccoDB";
import {
  ExtraSummaryFirst,
  ExtraSummarySecond,
  ExtraSummaryThird,
  calcExtraSummary,
} from "@/utils/calcExtraSummary";
import { useMemo, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./summary.styles";

export interface DatePropSecond {
  startDate: Date;
  endDate: Date;
}
export interface DatePropThird {
  selectedDate: Date;
}

export default function TabTwoScreen() {
  const insets = useSafeAreaInsets(); // 화면의 안전 영역 정보를 가져오는 훅 (예: 노치, 홈 인디케이터 등)
  // summarys는 state 객체를 담은 객체임.
  const {
    summaryFirst,
    summarySecond,
    summaryThird,
    refreshSecondSummary,
    refreshThirdSummary,
  } = useSummary() as SummaryContextValue;

  const titles = ["전체 통계", "기간별 통계", "날짜별 통계"];
  const [currentIndex, setCurrentIndex] = useState(0);

  const extraSummaryFirst = useMemo(() => {
    return calcExtraSummary("first", { summaryFirst }) as ExtraSummaryFirst;
  }, [summaryFirst]);
  const extraSummarySecond = useMemo(() => {
    return calcExtraSummary("second", { summarySecond }) as ExtraSummarySecond;
  }, [summarySecond]);
  const extraSummaryThird = useMemo(() => {
    return calcExtraSummary("third", { summaryThird }) as ExtraSummaryThird;
  }, [summaryThird]);

  const screens = [
    <FirstSummaryView key="first" data={extraSummaryFirst} />,
    <SecondSummaryView key="second" data={extraSummarySecond} />,
    <ThirdSummaryView key="third" data={extraSummaryThird} />,
  ];

  const handlePrev = () =>
    setCurrentIndex((prev) => (prev === 0 ? 2 : prev - 1));
  const handleNext = () =>
    setCurrentIndex((prev) => (prev === 2 ? 0 : prev + 1));

  return (
    <View style={[styles.container, { marginTop: insets.top }]}>
      <View style={styles.pageHeader}>
        <TouchableOpacity onPress={handlePrev}>
          <Text style={styles.arrowText}>◁</Text>
        </TouchableOpacity>
        <Text style={styles.mainTitle}>{titles[currentIndex]}</Text>
        <TouchableOpacity onPress={handleNext}>
          <Text style={styles.arrowText}>▷</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>{screens[currentIndex]}</ScrollView>
    </View>
  );
}
