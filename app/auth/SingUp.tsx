import { Link } from "expo-router";
import { Text, View } from "react-native";

const SingUp = () => {
  return (
    <View>
      <Text>SingUp</Text>
      <Link href="/auth/SingIn">Sing In</Link>
    </View>
  );
};

export default SingUp;
