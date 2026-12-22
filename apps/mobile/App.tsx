import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { WebView } from "react-native-webview";
import { ErrorScreen } from "./src/ErrorScreen";
import { color } from "./src/theme";

const WEB_URL = process.env.EXPO_PUBLIC_WEB_URL;

export default function App() {
  const [failed, setFailed] = useState(false);

  if (!WEB_URL) {
    return (
      <View style={styles.message}>
        <Text>
          EXPO_PUBLIC_WEB_URL이 없어요. apps/mobile/.env.local을 확인해 주세요.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      {failed ? (
        <ErrorScreen onRetry={() => setFailed(false)} />
      ) : (
        <WebView
          source={{ uri: WEB_URL }}
          style={styles.screen}
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.backgroundGrey },
  message: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
});
