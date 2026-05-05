import { Link, useLocalSearchParams } from "expo-router";

import { Text, View } from "react-native";

const SubscriptionsDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>Subsciptions Details: {id}</Text>
      <Link href="/tabs/subscriptions">Back to Subscriptions</Link>
    </View>
  );
};

export default SubscriptionsDetails;
