import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { WebView } from "react-native-webview";

const WEB_URL = process.env.EXPO_PUBLIC_WEB_URL;

export default function App() {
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
      <StatusBar style="dark" />
      <WebView source={{ uri: WEB_URL }} style={styles.screen} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  message: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
});
