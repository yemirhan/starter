import { Image } from "expo-image";
import { Pressable, StyleSheet, Text } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { api } from "@/convex/_generated/api";
import { authClient } from "@/lib/auth-client";
import { useMutation } from "@tanstack/react-query";
import { useQuery } from "convex/react";

const useSignIn = () => {
  return useMutation({
    mutationFn: async () => {
      const session = await authClient.getSession();
      if (session) {
        return session;
      }
      return await authClient.signIn.anonymous();
    },
  });
};

export default function HomeScreen() {
  const signIn = useSignIn();
  const session = authClient.useSession();

  const user = useQuery(api.auth.getCurrentUser);
  console.log(user);
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <Pressable onPress={() => signIn.mutate()}>
        <Text>Sign In</Text>
      </Pressable>
      <Text>{JSON.stringify(session, null, 2)}</Text>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
