import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Link href="/onboarding" className=" text-black  color-red-500">
        Go to Onboarding
      </Link>

      <Link href="/auth/SingIn" className=" text-black  color-red-500">
        Go to Sign In
      </Link>

      <Link href="/auth/SingUp" className=" text-black  color-red-500">
        Go to Sign Up
      </Link>

      <Link
        href={{
          pathname: "/tabs/subscriptions/id",
          params: { id: "spotify" },
        }}
        className=" text-black  color-red-500"
      >
        Spotify Subscription
      </Link>
      <Link
        href={{
          pathname: "/tabs/subscriptions/id",
          params: { id: "claude" },
        }}
      >
        Claude Max Subscription
      </Link>
    </View>
  );
}
