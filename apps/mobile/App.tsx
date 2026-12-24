import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import { BackHandler, StyleSheet, Text, View } from "react-native";
import { WebView } from "react-native-webview";
import { ErrorScreen } from "./src/ErrorScreen";
import { color } from "./src/theme";

const WEB_URL = process.env.EXPO_PUBLIC_WEB_URL;

export default function App() {
  const [failed, setFailed] = useState(false);
  const webViewRef = useRef<WebView<object>>(null);
  const canGoBack = useRef(false);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        const webView = webViewRef.current;
        if (webView && canGoBack.current) {
          webView.goBack();
          return true;
        }
        return false;
      }
    );
    return () => subscription.remove();
  }, []);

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
          ref={webViewRef}
          source={{ uri: WEB_URL }}
          style={styles.screen}
          onError={() => setFailed(true)}
          onNavigationStateChange={(state) => {
            canGoBack.current = state.canGoBack;
          }}
          allowsBackForwardNavigationGestures
          keyboardDisplayRequiresUserAction={false}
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
