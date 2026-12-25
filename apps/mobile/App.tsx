import { StatusBar } from "expo-status-bar";
import * as WebBrowser from "expo-web-browser";
import { useEffect, useRef, useState } from "react";
import { BackHandler, StyleSheet, Text, View } from "react-native";
import { WebView } from "react-native-webview";
import type { NativeToWebMessage } from "@blip/bridge";
import {
  APP_VERSION,
  createEvent,
  handleMessage,
  toInjectedScript,
} from "./src/bridge";
import { ErrorScreen } from "./src/ErrorScreen";
import { onNotificationTap } from "./src/notifications";
import { color } from "./src/theme";

const WEB_URL = process.env.EXPO_PUBLIC_WEB_URL;

function isBlipUrl(url: string): boolean {
  return url === WEB_URL || url.startsWith(`${WEB_URL}/`);
}

export default function App() {
  const [failed, setFailed] = useState(false);
  const webViewRef = useRef<WebView<object>>(null);
  const canGoBack = useRef(false);
  // 웹이 "들을 준비가 됐다"고 알렸는지
  const webReady = useRef(false);
  // 웹이 준비되기 전에 눌린 알림의 화면. 준비되면 보낸다
  const pendingEvent = useRef<NativeToWebMessage | null>(null);

  function sendToWeb(message: NativeToWebMessage) {
    webViewRef.current?.injectJavaScript(toInjectedScript(message));
  }

  // 사용자가 알림을 누르면 웹에 그 화면으로 가라고 알린다
  useEffect(() => {
    return onNotificationTap((path) => {
      const event = createEvent("navigate", { path });
      if (!event) {
        return;
      }
      if (webReady.current) {
        sendToWeb(event);
      } else {
        // 앱이 알림으로 막 켜진 경우. 웹이 아직 듣지 못한다
        pendingEvent.current = event;
      }
    });
  }, []);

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
          onError={() => {
            // 웹뷰를 다시 띄우면 웹이 준비됐다고 다시 알려 줄 때까지 기다린다
            webReady.current = false;
            setFailed(true);
          }}
          onNavigationStateChange={(state) => {
            canGoBack.current = state.canGoBack;
          }}
          allowsBackForwardNavigationGestures
          keyboardDisplayRequiresUserAction={false}
          // User-Agent 끝에 붙는다. 웹의 서버가 이것을 보고 앱에서 온 요청인지 안다
          applicationNameForUserAgent={`Blip/${APP_VERSION}`}
          setSupportMultipleWindows={false}
          onShouldStartLoadWithRequest={(request) => {
            if (isBlipUrl(request.url) || !request.url.startsWith("http")) {
              return true;
            }
            // 바깥 site는 WebView 대신 인앱 브라우저로 연다
            void WebBrowser.openBrowserAsync(request.url);
            return false;
          }}
          onMessage={(event) => {
            if (!isBlipUrl(event.nativeEvent.url)) {
              return;
            }
            void handleMessage(event.nativeEvent.data, () => {
              webReady.current = true;
              // 기다리던 것이 있으면 이제 보낸다
              if (pendingEvent.current) {
                sendToWeb(pendingEvent.current);
                pendingEvent.current = null;
              }
            }).then((response) => {
              if (response) {
                sendToWeb(response);
              }
            });
          }}
          webviewDebuggingEnabled={__DEV__}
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
