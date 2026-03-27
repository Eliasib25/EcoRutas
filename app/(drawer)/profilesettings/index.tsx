import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import ThemedButton from "@/presentation/ui/theme/components/themed-button";
import ThemedTextInput from "@/presentation/ui/theme/components/themed-text-input";
import { Formik } from "formik";
import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

const profileData = {
  names: "Papocheman",
  lastNames: "Benítez Mercado",
  phone: "3016050750",
  email: "papocheman@gmail.com",
  address: "Calle 123 #45-67",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const ProfileSettingScreen = () => {
  return (
    <DrawerLayout withContainer={false} title="CONFIGURACIÓN DE PERFIL">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView>
          <Formik
            initialValues={profileData}
            onSubmit={(values) => console.log(values)}
          >
            {({ handleChange, handleBlur, handleSubmit, values }) => (
              <View className="items-center gap-6 mx-8 my-2">
                <ThemedTextInput
                  nameInput="Nombres:"
                  placeholder="Nombres"
                  iconInto="person"
                  onChangeText={handleChange("names")}
                  onBlur={handleBlur("names")}
                  value={values.names}
                />
                <ThemedTextInput
                  nameInput="Apellidos:"
                  placeholder="Apellidos"
                  iconInto="pricetag"
                  onChangeText={handleChange("lastNames")}
                  onBlur={handleBlur("lastNames")}
                  value={values.lastNames}
                />
                <ThemedTextInput
                  nameInput="Teléfono:"
                  placeholder="Teléfono"
                  iconInto="call"
                  onChangeText={handleChange("phone")}
                  onBlur={handleBlur("phone")}
                  value={values.phone}
                />
                <ThemedTextInput
                  nameInput="Correo:"
                  placeholder="Correo"
                  iconInto="mail"
                  onChangeText={handleChange("email")}
                  onBlur={handleBlur("email")}
                  value={values.email}
                />
                <ThemedTextInput
                  nameInput="Dirección:"
                  placeholder="Dirección"
                  iconInto="home"
                  onChangeText={handleChange("address")}
                  onBlur={handleBlur("address")}
                  value={values.address}
                />
                <ThemedTextInput
                  nameInput="Contraseña actual:"
                  iconInto="lock-closed"
                  secureTextEntry
                  onChangeText={handleChange("currentPassword")}
                  onBlur={handleBlur("currentPassword")}
                  value={values.currentPassword}
                />
                <ThemedTextInput
                  nameInput="Contraseña nueva:"
                  iconInto="key"
                  secureTextEntry
                  onChangeText={handleChange("newPassword")}
                  onBlur={handleBlur("newPassword")}
                  value={values.newPassword}
                />
                <ThemedTextInput
                  nameInput="Confirmar contraseña:"
                  iconInto="checkmark-done-circle"
                  secureTextEntry
                  onChangeText={handleChange("confirmPassword")}
                  onBlur={handleBlur("confirmPassword")}
                  value={values.confirmPassword}
                />
                <View className="self-center w-5/6 mt-6">
                  <ThemedButton onPress={() => handleSubmit()}>
                    Guardar
                  </ThemedButton>
                </View>
              </View>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </DrawerLayout>
  );
};

export default ProfileSettingScreen;
