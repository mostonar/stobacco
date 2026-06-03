import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7c39f",
    margin: 16,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#000",
    padding: 20,
    // 그림자 효과를 추가하면 더 사진과 비슷해집니다.
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  pageHeader: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginHorizontal: 20,
  },
  arrowText: {
    fontSize: 24,
  },
  startDateText: {
    textAlign: "center",
    marginBottom: 20,
    fontSize: 16,
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  triangle: {
    marginRight: 8,
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  sectionContent: {
    paddingLeft: 25,
  },
  bigValue: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 5,
  },
  subValue: {
    fontSize: 16,
    color: "#333",
    marginVertical: 2,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
