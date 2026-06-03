import { useSummary } from "@/context/SummaryContext";
import { SummaryContextValue } from "@/hooks/useStobaccoDB";
import { Button, View } from "react-native";

export default function HomeScreen() {
  const { addRecord } = useSummary() as SummaryContextValue;

  const handlePress = () => {
    addRecord(1);
  };
  return (
    <View style={{ marginTop: 100 }}>
      <Button title="add record" onPress={handlePress} />
    </View>
  );
}
