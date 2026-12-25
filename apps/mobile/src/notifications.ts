import type { NotificationPermission } from "@blip/bridge";
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

const CHANNEL_ID = "default";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// Android 13이상은 채널이 하나라도 있어야 권한 창이 뜨고 토큰을 받을 수 있다
async function ensureChannel(): Promise<void> {
  if (Platform.OS !== "android") {
    return;
  }
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: "큰손 공시",
    importance: Notifications.AndroidImportance.HIGH,
  });
}

async function getPushToken(): Promise<string> {
  const projectId: unknown =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;
  if (typeof projectId !== "string") {
    throw new Error("Expo project id가 없습니다.");
  }
  const token = await Notifications.getExpoPushTokenAsync({ projectId });
  return token.data;
}

// OS가 알려 준 권한 상태를 계약 모양으로 변경
async function toPermission(
  response: Notifications.NotificationPermissionsStatus
): Promise<NotificationPermission> {
  if (response.granted) {
    return { status: "granted", token: await getPushToken() };
  }
  return {
    status: response.canAskAgain ? "askable" : "blocked",
  };
}

// 권한 상태만 확인한다. 권한 창은 x
export async function getNotificationPermission(): Promise<NotificationPermission> {
  await ensureChannel();
  return toPermission(await Notifications.getPermissionsAsync());
}

// 권한을 물어볼 수 있으면 OS의 권한 창을 띄우고, 그 뒤의 상태를 돌려준다
export async function requestNotificationPermission(): Promise<NotificationPermission> {
  await ensureChannel();

  const current = await Notifications.getPermissionsAsync();
  if (current.granted || !current.canAskAgain) {
    return toPermission(current);
  }
  return toPermission(await Notifications.requestPermissionsAsync());
}
