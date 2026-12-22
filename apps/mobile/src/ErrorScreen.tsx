import { Pressable, StyleSheet, Text, View } from "react-native";
import { color, radius, text } from "./theme";

type ErrorScreenProps = {
  onRetry: () => void;
};

export function ErrorScreen({ onRetry }: ErrorScreenProps) {
  return (
    <View style={styles.screen}>
      <View style={styles.message}>
        <Text accessibilityRole="header" style={styles.title}>
          지금은 정보를 불러올 수 없어요
        </Text>
        <Text style={styles.description}>
          인터넷 연결을 확인한 뒤 다시 시도해 볼 수 있어요.
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={onRetry}
        style={styles.button}
      >
        <Text style={styles.buttonLabel}>다시 시도</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 16,
    backgroundColor: color.backgroundGrey,
  },
  message: {
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  title: {
    ...text.t4,
    fontWeight: "700",
    textAlign: "center",
    color: color.textPrimary,
  },
  description: {
    ...text.t6,
    textAlign: "center",
    color: color.textSecondary,
  },
  button: {
    borderRadius: radius.lg,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: color.backgroundFloated,
  },
  buttonLabel: {
    ...text.t5,
    fontWeight: "600",
    color: color.textPrimary,
  },
});
