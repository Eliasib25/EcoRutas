import { getNotices } from "@/core/notice/actions/get-notices";
import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import NoticeCard from "@/presentation/ui/recyclinginformation/NoticeCard";
import RecyclingBin from "@/presentation/ui/recyclinginformation/RecyclingBin";
import { ExternalLink } from "@/presentation/ui/theme/components/external-link";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import { useThemeColor } from "@/presentation/ui/theme/hooks/use-theme-color";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  View,
} from "react-native";

const recyclingInformation = [
  {
    id: 1,
    image: require("@/assets/images/recyclinginformation/plasticandcans.png"),
    title: "Plásticos y latas",
    bgColor: "bg-yellow-100",
  },
  {
    id: 2,
    image: require("@/assets/images/recyclinginformation/paperandcardboard.png"),
    title: "Papeles y cartones",
    bgColor: "bg-light-tertiary",
  },
  {
    id: 3,
    image: require("@/assets/images/recyclinginformation/glass.png"),
    title: "Vidrio",
    bgColor: "bg-green-100",
  },
  {
    id: 4,
    image: require("@/assets/images/recyclinginformation/hazardousmaterials.png"),
    title: "Residuos peligrosos",
    bgColor: "bg-red-100",
  },
  {
    id: 5,
    image: require("@/assets/images/recyclinginformation/organicwaste.png"),
    title: "Residuos orgánicos",
    bgColor: "bg-orange-100",
  },
  {
    id: 6,
    image: require("@/assets/images/recyclinginformation/various.png"),
    title: "Varios",
    bgColor: "bg-gray-100",
  },
];

const recyclingArrow = require("@/assets/images/recyclinginformation/recycling-arrow.png");

const RecyclingInformationScreen = () => {
  const primaryColor = useThemeColor({}, "primary");
  const secondaryColor = useThemeColor({}, "secondary");
  const tertiaryColor = useThemeColor({}, "tertiary");
  const [refreshing, setRefreshing] = useState(false);

  const noticesQuery = useQuery({
    queryKey: ["notices"],
    queryFn: async () => {
      const result = await getNotices();
      if (!result.ok) {
        throw new Error(result.message || "No se pudieron cargar los avisos");
      }
      return result.notices;
    },
    retry: false,
  });

  useFocusEffect(
    useCallback(() => {
      noticesQuery.refetch();
    }, []),
  );

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await noticesQuery.refetch();
    } finally {
      setRefreshing(false);
    }
  }, [noticesQuery.refetch]);

  return (
    <DrawerLayout withContainer={false} title="INFORMACIÓN Y AVISOS">
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[primaryColor]}
          />
        }
      >
        {/* Sección 1: Aprende a reciclar */}
        <View className="flex-row items-center gap-3 mt-6 mb-4">
          <Image source={recyclingArrow} className="w-10 h-10" />
          <View>
            <ThemedText type="semi-bold" className="text-2xl">
              Aprende a reciclar
            </ThemedText>
            <ThemedText className="text-base">
              Los 6 colores del reciclaje
            </ThemedText>
          </View>
        </View>

        {/* Grid de botes 3x2 */}
        <View className="flex-row flex-wrap justify-between">
          {recyclingInformation.map((item) => (
            <RecyclingBin
              key={item.id}
              image={item.image}
              title={item.title}
              backgroundColor={item.bgColor}
            />
          ))}
        </View>

        {/* Sección 2: Avisos recientes */}
        <View className="flex-row items-center gap-2 mt-6 mb-4">
          <Ionicons name="megaphone" size={36} color={primaryColor} />
          <ThemedText type="semi-bold" className="text-2xl">
            Avisos recientes
          </ThemedText>
        </View>

        {/* Lista de avisos */}
        {noticesQuery.isLoading ? (
          <View className="items-center py-8">
            <ActivityIndicator size="small" color={primaryColor} />
          </View>
        ) : noticesQuery.isError ? (
          <View className="items-center py-8">
            <ThemedText className="text-red-500">
              No se pudieron cargar los avisos
            </ThemedText>
          </View>
        ) : noticesQuery.data?.length === 0 ? (
          <View className="items-center py-8">
            <ThemedText>No hay avisos disponibles</ThemedText>
          </View>
        ) : (
          noticesQuery.data?.map((notice) => (
            <NoticeCard
              key={notice.id}
              titulo={notice.titulo}
              descripcion={notice.descripcion}
              fecha={notice.fechaCreacion}
            />
          ))
        )}

        {/* Sección 3: Más información sobre reciclaje */}
        <ExternalLink href="https://interaseo.com.co/" asChild>
          <Pressable className="flex-row items-center gap-3 p-4 mt-6 bg-light-secondary/30 rounded-xl">
            <Ionicons name="document-text" size={24} color={secondaryColor} />
            <ThemedText type="semi-bold" className="flex-1 text-base">
              Más información sobre reciclaje
            </ThemedText>
            <Ionicons name="chevron-forward" size={20} color={secondaryColor} />
          </Pressable>
        </ExternalLink>
      </ScrollView>
    </DrawerLayout>
  );
};

export default RecyclingInformationScreen;
