import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import { useThemeColor } from "../hooks/use-theme-color";
import ThemedText from "./themed-text";

interface Props extends TextInputProps {
  icon?: keyof typeof Ionicons.glyphMap;
  iconInto?: keyof typeof Ionicons.glyphMap;
  nameInput?: string;
}

const ThemedTextInput = ({
  icon,
  iconInto,
  nameInput,
  style,
  ...rest
}: Props) => {
  const primaryColor = useThemeColor({}, "primary");
  const textColor = useThemeColor({}, "text");

  const [isActive, setisActive] = useState(false);
  const inputRef = useRef<TextInput>(null);

  if (icon) {
    return (
      <View
        className="flex-row items-center gap-2 p-3"
        onTouchStart={() => inputRef.current?.focus()}
      >
        {icon && (
          <Ionicons
            name={icon}
            size={28}
            color={primaryColor}
            style={{ marginRight: 10 }}
          />
        )}
        <TextInput
          ref={inputRef}
          placeholderTextColor={textColor}
          onFocus={() => setisActive(true)}
          onBlur={() => setisActive(false)}
          style={{
            color: textColor,
            borderColor: isActive ? primaryColor : "transparent",
            borderWidth: 2,
          }}
          {...rest}
          className="flex-1 px-3 py-4 bg-white border border-collapse rounded-full shadow-2xl dark:shadow-none dark:bg-gray-800"
        />
        {iconInto && (
          <Ionicons
            name={iconInto}
            size={28}
            color={primaryColor}
            style={{ marginLeft: 10 }}
          />
        )}
      </View>
    );
  }

  return (
    <View className="flex-row items-center gap-1">
      {nameInput && (
        <ThemedText
          className="w-3/12 overflow-auto text-wrap"
          adjustsFontSizeToFit
          numberOfLines={2}
        >
          {nameInput}
        </ThemedText>
      )}
      <TextInput
        ref={inputRef}
        placeholderTextColor={textColor}
        numberOfLines={1}
        onFocus={() => setisActive(true)}
        onBlur={() => setisActive(false)}
        style={{
          color: textColor,
          borderColor: isActive ? primaryColor : "transparent",
          borderWidth: 2,
        }}
        {...rest}
        className="flex-1 px-3 py-4 bg-white border border-collapse rounded-full shadow-2xl dark:shadow-none dark:bg-gray-800"
      />
      {iconInto && (
        <Ionicons
          name={iconInto}
          size={26}
          color={primaryColor}
          style={{ position: "absolute", right: 14 }}
        />
      )}
    </View>
  );
};

export default ThemedTextInput;

const styles = StyleSheet.create({
  border: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 5,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
});
