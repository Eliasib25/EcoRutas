import DrawerLayout from "@/presentation/layouts/DrawerLayout";
import ThemedText from "@/presentation/theme/components/themed-text";
import React from "react";
import { ScrollView, View } from "react-native";

const MapsScreen = () => {
  return (
    <DrawerLayout>
      <ScrollView className="flex-1">
        <View className="items-center justify-center flex-1">
          <ThemedText className="text-xl">Maps Screen</ThemedText>
        </View>
      </ScrollView>
    </DrawerLayout>
  );
};

export default MapsScreen;
