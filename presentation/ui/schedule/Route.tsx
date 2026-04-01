import React from "react";
import { View } from "react-native";
import ThemedText from "../theme/components/themed-text";

interface Props {
  routeName: string;
  hour: string;
}

const Route = ({ routeName, hour }: Props) => {
  return (
    <View
      style={{ borderRadius: 10 }}
      className="flex-row py-4 shadow-2xl bg-white dark:bg-gray-800  dark:shadow-none  items-center justify-between px-6"
    >
      <ThemedText type="h2" className="font-bold">
        {routeName}
      </ThemedText>
      <ThemedText type="h2" className="font-bold">
        {hour}
      </ThemedText>
    </View>
  );
};

export default Route;
