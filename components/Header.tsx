import { useRouter } from "expo-router";
import { StatusBar, Text, TouchableOpacity, View } from "react-native";

import Octicons from "@expo/vector-icons/Octicons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Header() {
  const router = useRouter();
  return (
    <SafeAreaView>
      <StatusBar barStyle={"dark-content"} />
      <View className="flex-row items-center justify-between bg-background p-5">
        <Text className="text-text text-xl font-bold">News App</Text>
        <TouchableOpacity onPress={() => router.push("/")}>
          <Octicons name="feed-person" size={24} color="#CD5C5C" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
