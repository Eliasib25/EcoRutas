import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { View } from "react-native";
import ThemedText from "../theme/components/themed-text";
import { useThemeColor } from "../theme/hooks/use-theme-color";

interface Props {
  titulo: string;
  descripcion: string;
  fecha: string;
}

const getNoticeIcon = (titulo: string) => {
  const lower = titulo.toLowerCase();
  if (
    lower.includes("ambiental") ||
    lower.includes("recicla") ||
    lower.includes("evento") ||
    lower.includes("árbol") ||
    lower.includes("arbol")
  ) {
    return {
      name: "leaf-outline" as const,
      bgColor: "bg-green-100",
      iconColor: "#22c55e",
    };
  }
  if (
    lower.includes("camión") ||
    lower.includes("camion") ||
    lower.includes("recolección") ||
    lower.includes("recoleccion") ||
    lower.includes("basura")
  ) {
    return {
      name: "car-outline" as const,
      bgColor: "bg-blue-100",
      iconColor: "#3b82f6",
    };
  }
  return {
    name: "people-outline" as const,
    bgColor: "bg-purple-100",
    iconColor: "#a855f7",
  };
};

const NoticeCard = ({ titulo, descripcion, fecha }: Props) => {
  const icon = getNoticeIcon(titulo);
  const primaryColor = useThemeColor({}, "primary");

  const formattedFecha = (() => {
    const date = new Date(fecha);
    const day = fecha.slice(8, 10);
    const month = date.toLocaleString("es-ES", { month: "short" });
    const year = fecha.slice(0, 4);
    return `${day} ${month}`;
  })();

  return (
    <View className="flex-row items-center gap-5 px-4 py-4 mb-2 bg-white shadow-2xl rounded-xl dark:bg-light-secondary/20">
      <View
        className={`w-12 h-12 rounded-full items-center justify-center ${icon.bgColor}`}
      >
        <Ionicons name={icon.name} size={28} color={icon.iconColor} />
      </View>
      <View className="flex-1">
        <ThemedText type="semi-bold" className="text-xl">
          {titulo}
        </ThemedText>
        <ThemedText className="text-base" numberOfLines={2}>
          {descripcion}
        </ThemedText>
      </View>
      {/* <View className="flex-col items-center justify-center gap-1">
        <Ionicons name="calendar" size={20} color={icon.iconColor} />
      </View> */}
    </View>
  );
};

export default NoticeCard;
