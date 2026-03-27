import React from "react";
import { Text, TextProps } from "react-native";
import { useThemeColor } from "../hooks/use-theme-color";

type TextType = "default" | "italic" | "h1" | "h2" | "semi-bold" | "link";

interface Props extends TextProps {
  className?: string;
  type?: TextType;
}

const TextStyle = {
  default: "font-normal",
  italic: "italic",
  h1: "text-3xl",
  h2: "text-2xl",
  "semi-bold": "font-semibold",
  link: "font-normal underline",
};

const ThemedText = ({ className, type, children, ...rest }: Props) => {
  const textColor = useThemeColor({}, "text");
  return (
    <Text
      className={["", TextStyle[type || "default"], className].join(" ")}
      {...rest}
      style={{ color: textColor }}
    >
      {children}
    </Text>
  );
};

export default ThemedText;
