import PostHog, { PostHogProvider } from "posthog-react-native";
import React from "react";

export const posthog = new PostHog(process.env.EXPO_PUBLIC_POSTHOG_API_KEY, {
  // usually 'https://us.i.posthog.com' or 'https://eu.i.posthog.com'

  host: "https://us.i.posthog.com",
});

export function PosthogProvider({ children }: { children: React.ReactNode }) {
  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
}
