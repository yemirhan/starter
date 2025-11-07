import { useEffect } from "react";
import { Platform } from "react-native";
import Purchases from "react-native-purchases";

export function useInitializeRevenuecat() {
  useEffect(() => {
    Purchases.setLogLevel(Purchases.LOG_LEVEL.VERBOSE);

    if (Platform.OS === "ios") {
      Purchases.configure({
        apiKey: process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_IOS,
      });
    } else if (Platform.OS === "android") {
      Purchases.configure({
        apiKey: process.env.EXPO_PUBLIC_REVENUECAT_API_KEY_ANDROID,
      });
    }
  }, []);
}
