import { type ErrorBoundaryProps } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export function ErrorScreen({ retry }: ErrorBoundaryProps) {
  return (
    <View style={styles.container}>
      <Text>Noe gikk galt</Text>
      <Button title="Prøv igjen" onPress={retry}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});