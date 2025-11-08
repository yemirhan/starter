import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { useInitializeRevenuecat } from "@/hooks/use-initialize-revenuecat";
import { ConvexClientProvider } from "@/providers/convex-client";
import { PosthogProvider } from "@/providers/posthog";
import { QueryClientProvider } from "@/providers/query-client";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  useInitializeRevenuecat();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <ConvexClientProvider>
        <PosthogProvider>
          <QueryClientProvider>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen
                name="modal"
                options={{ presentation: "modal", title: "Modal" }}
              />
            </Stack>
          </QueryClientProvider>
        </PosthogProvider>
      </ConvexClientProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
