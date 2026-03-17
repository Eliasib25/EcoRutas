import React from "react";
import { Pressable, PressableProps, Text } from "react-native";

interface Props extends PressableProps {
  className?: string;
  children: string;
  disabled?: boolean;
}

const ThemedButton = ({ className, children, disabled, ...rest }: Props) => {
  return (
    <Pressable
      className={`w-full bg-light-primary items-center rounded-full p-4 active:opacity-80 ${
        disabled ? "opacity-80" : ""
      } ${className}`}
      disabled={disabled}
      {...rest}
    >
      <Text className="text-2xl font-bold text-black"> {children}</Text>
    </Pressable>
  );
};

export default ThemedButton;
