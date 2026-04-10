import CustomImage from "@/presentation/ui/image/CustomImage";
import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import ThemedButton from "@/presentation/ui/theme/components/themed-button";
import ThemedDropdown from "@/presentation/ui/theme/components/themed-dropdown";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import ThemedTextInput from "@/presentation/ui/theme/components/themed-text-input";
import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

const problemTypes = [
  { label: "Operacional", value: "operational" },
  { label: "Tráfico", value: "traffic" },
  { label: "Basura", value: "garbage" },
  { label: "Baches", value: "potholes" },
];

const ReportScreen = () => {
  return (
    <DrawerLayout withContainer={false} title="REPORTES">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView>
          <View className="items-center flex-1 py-2 mx-8">
            <ThemedText type="semi-bold" className="mb-4 text-base text-center">
              Estamos para ayudarte y por eso buscamos que puedas informarnos
              sobre irregularidades que perjudican a la ciudadanía
            </ThemedText>

            <CustomImage
              width={243}
              height={211}
              source={require("@/assets/images/reports/image-report.png")}
              className="rounded-xl"
            />

            <View className="flex-1 w-full gap-4 p-1">
              <View className="flex-row items-center gap-1 ml-2">
                <ThemedText>Tipo de problema:</ThemedText>
                <ThemedDropdown options={problemTypes} className="flex-1" />
              </View>
              <ThemedTextInput
                multiline
                numberOfLines={5}
                placeholder="Descripción del problema"
                aria-expanded
              />
              <ThemedTextInput placeholder="Dirección" />
              <ThemedButton>Enviar</ThemedButton>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </DrawerLayout>
  );
};

export default ReportScreen;
