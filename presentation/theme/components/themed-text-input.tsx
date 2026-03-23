import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import { useThemeColor } from "../hooks/use-theme-color";

interface Props extends TextInputProps {
  icon?: keyof typeof Ionicons.glyphMap;
}

const ThemedTextInput = ({ icon, style, ...rest }: Props) => {
  const primaryColor = useThemeColor({}, "primary");
  const textColor = useThemeColor({}, "text");

  const [isActive, setisActive] = useState(false);
  const inputRef = useRef<TextInput>(null);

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
        className="flex-1 py-4 bg-white border border-collapse rounded-full shadow-2xl dark:shadow-none dark:bg-gray-800"
      />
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
