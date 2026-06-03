import { ExtraSummarySecond } from "@/utils/calcExtraSummary";
import React from "react";
import { Text, View } from "react-native";

const SecondSummaryView = ({ data }: { data: ExtraSummarySecond }) => {
  return (
    <View>
      <Text>기간별 통계 UI - 준비 중입니다.</Text>
    </View>
  );
};
export default React.memo(SecondSummaryView);
