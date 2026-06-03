import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 5,
  },
  // 1. 날짜: 작고 가늘게, 중앙 정렬
  startDateText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 25,
    fontWeight: "400",
  },
  section: {
    marginBottom: 30,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: {
    fontSize: 12,
    color: "#333",
    marginRight: 6,
  },
  // 2. 섹션 타이틀: 중간 크기, 굵게
  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#000",
  },
  // 3. 메인 데이터 (Big): 아주 크고 굵게 (주인공)
  contentBig: {
    paddingLeft: 25,
  },
  bigValue: {
    fontSize: 34,
    fontWeight: "800",
    color: "#000",
    letterSpacing: -0.5,
  },
  unitBig: {
    fontSize: 20,
    fontWeight: "600",
  },
  // 4. 상세 리스트 (Small): 가장 작게, 더 많이 들여쓰기
  contentSmall: {
    paddingLeft: 35,
    marginTop: 4,
  },
  smallValue: {
    fontSize: 14, // 확 줄임
    color: "#444",
    marginVertical: 1,
    fontWeight: "400",
  },
});
