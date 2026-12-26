import { Text, View, StyleSheet } from "react-native";
import { Stack } from "expo-router";


export default function Index() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Mine utgifter" }}/>
      <Text>Mine utgifter</Text>
      <Text>Mine utgifter</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
