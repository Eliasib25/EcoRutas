import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import { useColorScheme, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { useThemeColor } from "../hooks/use-theme-color";

interface DropdownOption {
  label: string;
  value: string;
}

interface Props {
  icon?: keyof typeof Ionicons.glyphMap;
  options: DropdownOption[];
  placeholder?: string;
  value?: string;
  onChangeValue?: (value: string) => void;
  className?: string;
}

const ThemedDropdown = ({
  icon,
  options,
  placeholder = "Seleccionar...",
  value,
  onChangeValue,
  className,
}: Props) => {
  const primaryColor = useThemeColor({}, "primary");
  const textColor = useThemeColor({}, "text");
  const fieldColor = useThemeColor({}, "field");
  const theme = useColorScheme();

  const [isFocus, setIsFocus] = useState(false);
  const dropdownRef = useRef<Dropdown>(null);

  return (
    <View className={`flex-row items-center gap-2 p-3 ${className}`}>
      {icon && (
        <Ionicons
          name={icon}
          size={28}
          color={primaryColor}
          style={{ marginRight: 10 }}
        />
      )}
      <Dropdown
        ref={dropdownRef}
        style={{
          flex: 1,
          height: 53,
          borderColor: isFocus ? primaryColor : "transparent",
          borderWidth: 2,
          borderRadius: 100,
          paddingHorizontal: 10,
          backgroundColor: fieldColor,
          ...(theme === "light" && {
            shadowColor: "rgba(0, 0, 0, 0.35)",
            shadowOffset: { width: 0, height: 12 },
            shadowRadius: 38,
            shadowOpacity: 1,
            elevation: 12,
          }),
        }}
        placeholderStyle={{
          fontSize: 14,
          color: textColor,
          backgroundColor: fieldColor,
        }}
        selectedTextStyle={{
          fontSize: 14,
          color: textColor,
          backgroundColor: fieldColor,
        }}
        inputSearchStyle={{
          height: 40,
          fontSize: 14,
          color: textColor,
          backgroundColor: fieldColor,
        }}
        itemTextStyle={{
          color: textColor,
          backgroundColor: fieldColor,
        }}
        itemContainerStyle={{
          backgroundColor: fieldColor,
        }}
        containerStyle={{
          backgroundColor: fieldColor,
        }}
        activeColor={fieldColor}
        // iconStyle={{
        //   width: 20,
        //   height: 20,
        // }}
        data={options}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        searchPlaceholder="Buscar..."
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          onChangeValue?.(item.value);
          setIsFocus(false);
        }}
        // renderLeftIcon={() =>
        //   icon ? (
        //     <Ionicons
        //       name={icon}
        //       size={28}
        //       color={primaryColor}
        //       style={{ marginRight: 10 }}
        //     />
        //   ) : null
        // }
      />
    </View>
  );
};

export default ThemedDropdown;
