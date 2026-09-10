import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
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
  secureTextEntry,
  style,
  ...rest
}: Props) => {
  const primaryColor = useThemeColor({}, "primary");
  const textColor = useThemeColor({}, "text");

  const [isActive, setisActive] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const showToggle = secureTextEntry === true;
  const effectiveSecure = showToggle ? !isPasswordVisible : secureTextEntry;
  const toggleIcon = isPasswordVisible ? "eye-off-outline" : "eye-outline";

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
        <View className="flex-1 relative">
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
            secureTextEntry={effectiveSecure}
            className="flex-1 px-3 py-4 bg-white border border-collapse rounded-full shadow-2xl dark:shadow-none dark:bg-gray-800"
          />
          {showToggle && (
            <Pressable
              onPress={() => setIsPasswordVisible((prev) => !prev)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              style={{
                position: "absolute",
                right: 14,
                top: 0,
                bottom: 0,
                justifyContent: "center",
              }}
            >
              <Ionicons name={toggleIcon} size={24} color={primaryColor} />
            </Pressable>
          )}
          {!showToggle && iconInto && (
            <Ionicons
              name={iconInto}
              size={28}
              color={primaryColor}
              style={{ position: "absolute", right: 14, top: 0, bottom: 0 }}
            />
          )}
        </View>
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
        secureTextEntry={effectiveSecure}
        className="flex-1 px-3 py-4 bg-white border border-collapse rounded-full shadow-2xl dark:shadow-none dark:bg-gray-800"
      />
      {showToggle && (
        <Pressable
          onPress={() => setIsPasswordVisible((prev) => !prev)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{ position: "absolute", right: 14 }}
        >
          <Ionicons name={toggleIcon} size={24} color={primaryColor} />
        </Pressable>
      )}
      {!showToggle && iconInto && (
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
