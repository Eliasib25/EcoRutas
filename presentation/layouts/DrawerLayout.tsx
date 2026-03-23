import { Ionicons } from "@expo/vector-icons";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import React, { PropsWithChildren } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ThemedText from "../theme/components/themed-text";
import ThemedView from "../theme/components/themed-view";
import { useThemeColor } from "../theme/hooks/use-theme-color";

interface Props extends PropsWithChildren {
  title?: string;
  withContainer?: boolean;
}

const DrawerLayout = ({ children, withContainer = true, title }: Props) => {
  const backgroundColor = useThemeColor({}, "background");
  const primaryColor = useThemeColor({}, "primary");

  const Navigation = useNavigation();

  const openMenu = () => {
    Navigation.dispatch(DrawerActions.toggleDrawer);
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: backgroundColor }}
    >
      <View className="flex-row items-center">
        <View className="ml-2">
          <Ionicons
            name="menu"
            size={46}
            color={primaryColor}
            onPress={openMenu}
          />
        </View>
        <View className="justify-center flex-1">
          <ThemedText
            type="h1"
            numberOfLines={2}
            adjustsFontSizeToFit={true}
            className="font-bold text-center"
          >
            {title}
          </ThemedText>
        </View>
      </View>

      {withContainer ? (
        <ThemedView className="items-center gap-6 mx-8 my-2">
          {children}
        </ThemedView>
      ) : (
        children
      )}
    </SafeAreaView>
  );
};

export default DrawerLayout;
