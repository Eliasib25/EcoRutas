import React from "react";
import { View } from "react-native";
import ThemedText from "../theme/components/themed-text";

interface Props {
  title: string;
  date: string;
  hour: string;
}

const Notification = ({ title, date, hour }: Props) => {
  return (
    <View className="flex-row items-center gap-4 border-b-2 border-[#505050] px-6">
      <View className="w-10 h-10 rounded-full bg-light-primary "></View>
      <View className="flex-1 gap-2 ">
        <ThemedText adjustsFontSizeToFit className="text-xl font-semibold">
          {title}
        </ThemedText>
        <ThemedText type="default" className="mb-2">
          {date} a las {hour}
        </ThemedText>
      </View>
    </View>
  );
};

export default Notification;
