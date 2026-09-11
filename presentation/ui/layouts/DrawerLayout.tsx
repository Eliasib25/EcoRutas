import { Ionicons } from "@expo/vector-icons";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import React, { PropsWithChildren } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ThemedText from "../theme/components/themed-text";
import ThemedView from "../theme/components/themed-view";
import { useThemeColor } from "../theme/hooks/use-theme-color";

interface Props extends PropsWithChildren {
  title?: string;
  withContainer?: boolean;
  withSafeArea?: boolean;
}

const DrawerLayout = ({
  children,
  withSafeArea = true,
  withContainer = true,
  title,
}: Props) => {
  const backgroundColor = useThemeColor({}, "background");
  const primaryColor = useThemeColor({}, "primary");

  const Navigation = useNavigation();

  const openMenu = () => {
    Navigation.dispatch(DrawerActions.toggleDrawer);
  };

  if (withSafeArea) {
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
          {title && (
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
          )}
        </View>
        {withContainer ? (
          <ThemedView className="items-center gap-6 mx-8 my-2">
            {children}
          </ThemedView>
        ) : (
          <>{children}</>
        )}
      </SafeAreaView>
    );
  }

  return (
    <View className="flex-1 bg-light-background dark:bg-dark-background">
      <View className="w-full h-full">
        <Pressable
          onPress={openMenu}
          style={styles.menuButton}
          className="flex-row items-center gap-2 p-2 bg-white/80 rounded-3xl dark:bg-gray-800/80"
        >
          <Ionicons name="menu" size={46} color={primaryColor} />
          <ThemedText type="semi-bold" className="text-xl">
            Menú
          </ThemedText>
        </Pressable>
        {children}
      </View>
    </View>
  );
};

export default DrawerLayout;

const styles = StyleSheet.create({
  menuButton: {
    position: "absolute",
    top: 40,
    left: 8,
    zIndex: 10,
  },
});
