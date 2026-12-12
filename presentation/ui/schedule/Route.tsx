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
      <View className="items-end">
        <View className="items-center">
          <ThemedText className="text-sm text-gray-500 dark:text-gray-400 mb-1 font-bold">
            Hora de inicio
          </ThemedText>
          <ThemedText type="h2" className="font-bold">
            {hour}
          </ThemedText>
        </View>
      </View>
    </View>
  );
};

export default Route;
