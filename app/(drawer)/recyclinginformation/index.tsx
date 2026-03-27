import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import RecyclingInformation from "@/presentation/ui/recyclinginformation/RecyclingInformation";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import React from "react";
import { FlatList, View } from "react-native";

const recyclingInformation = [
  {
    id: 1,
    image: require("@/assets/images/recyclinginformation/plasticandcans.png"),
    title: "Plásticos y latas",
  },
  {
    id: 2,
    image: require("@/assets/images/recyclinginformation/paperandcardboard.png"),
    title: "Papeles y cartones",
  },
  {
    id: 3,
    image: require("@/assets/images/recyclinginformation/glass.png"),
    title: "Vidrio",
  },
  {
    id: 4,
    image: require("@/assets/images/recyclinginformation/hazardousmaterials.png"),
    title: "Residuos peligrosos",
  },
  {
    id: 5,
    image: require("@/assets/images/recyclinginformation/organicwaste.png"),
    title: "Residuos orgánicos",
  },
  {
    id: 6,
    image: require("@/assets/images/recyclinginformation/various.png"),
    title: "Varios",
  },
];

const RecyclingInformationScreen = () => {
  return (
    <DrawerLayout withContainer={false} title="INFORMACIÓN SOBRE RECICLAJE">
      <ThemedText type="italic" className="text-2xl mt-6 text-center mb-6">
        LOS 6 COLORES DEL RECICLAJE
      </ThemedText>
      <View className="px-2">
        <FlatList
          data={recyclingInformation}
          numColumns={3}
          scrollEnabled={true}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <RecyclingInformation imageSource={item.image} title={item.title} />
          )}
        />
      </View>
    </DrawerLayout>
  );
};

export default RecyclingInformationScreen;
