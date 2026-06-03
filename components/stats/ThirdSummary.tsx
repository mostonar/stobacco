import { ExtraSummaryThird } from "@/utils/calcExtraSummary";
import React from "react";
import { Text, View } from "react-native";

const ThirdSummaryView = ({ data }: { data: ExtraSummaryThird }) => {
  return (
    <View>
      <Text>날짜별 통계 UI - 준비 중입니다.</Text>
    </View>
  );
};

export default React.memo(ThirdSummaryView);
