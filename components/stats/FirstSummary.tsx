import { ExtraSummaryFirst } from "@/utils/calcExtraSummary";
import React from "react";
import { Text, View } from "react-native";
import { styles } from "./FirstSummary.styles";

const FirstSummaryView = ({ data }: { data: ExtraSummaryFirst }) => {
  // 숫자 콤마 포맷터
  const fNum = (num: number) => Math.floor(num).toLocaleString();

  return (
    <View style={styles.container}>
      {/* 놓쳤던 날짜 부분 추가! */}
      <Text style={styles.startDateText}>
        시작 날짜 : {data.selectedDate.getFullYear()}.
        {(data.selectedDate.getMonth() + 1).toString().padStart(2, "0")}.
        {data.selectedDate.getDate().toString().padStart(2, "0")}
      </Text>

      {/* 1. 누적 담배: BIG */}
      <View style={styles.section}>
        <View style={styles.header}>
          <Text style={styles.icon}>▽</Text>
          <Text style={styles.sectionTitle}>누적 담배</Text>
        </View>
        <View style={styles.contentBig}>
          <Text style={styles.bigValue}>
            {fNum(data.totalGabby)} <Text style={styles.unitBig}>개비</Text>
          </Text>
        </View>
      </View>

      {/* 2. 평균 담배: SMALL LIST */}
      <View style={styles.section}>
        <View style={styles.header}>
          <Text style={styles.icon}>▽</Text>
          <Text style={styles.sectionTitle}>평균 담배</Text>
        </View>
        <View style={styles.contentSmall}>
          <Text style={styles.smallValue}>
            년 평균 : {data.avgGabby.year.toFixed(1)} 개비
          </Text>
          <Text style={styles.smallValue}>
            월 평균 : {data.avgGabby.month.toFixed(1)} 개비
          </Text>
          <Text style={styles.smallValue}>
            일 평균 : {data.avgGabby.day.toFixed(1)} 개비
          </Text>
        </View>
      </View>

      {/* 3. 누적 사용 금액: BIG */}
      <View style={styles.section}>
        <View style={styles.header}>
          <Text style={styles.icon}>▽</Text>
          <Text style={styles.sectionTitle}>누적 사용 금액</Text>
        </View>
        <View style={styles.contentBig}>
          <Text style={styles.bigValue}>
            {fNum(data.totalPrice)} <Text style={styles.unitBig}>원</Text>
          </Text>
        </View>
      </View>

      {/* 4. 평균 사용 금액: SMALL LIST */}
      <View style={styles.section}>
        <View style={styles.header}>
          <Text style={styles.icon}>▽</Text>
          <Text style={styles.sectionTitle}>평균 사용 금액</Text>
        </View>
        <View style={styles.contentSmall}>
          <Text style={styles.smallValue}>
            년 평균 : {fNum(data.avgPrice.year)} 원
          </Text>
          <Text style={styles.smallValue}>
            월 평균 : {fNum(data.avgPrice.month)} 원
          </Text>
          <Text style={styles.smallValue}>
            일 평균 : {fNum(data.avgPrice.day)} 원
          </Text>
        </View>
      </View>
    </View>
  );
};

const MemoizedFirstSummaryView = React.memo(FirstSummaryView);
MemoizedFirstSummaryView.displayName = "FirstSummaryView";

export default MemoizedFirstSummaryView;
