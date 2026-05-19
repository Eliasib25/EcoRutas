import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import ThemedButton from "@/presentation/ui/theme/components/themed-button";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import ThemedTextInput from "@/presentation/ui/theme/components/themed-text-input";
import { router } from "expo-router";
import { Formik } from "formik";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import * as Yup from "yup";

import { UpdateProfilePayload } from "@/core/profile/actions/update-profile";
import { useAuthStore } from "@/presentation/store/use-auth";
import { useProfileStore } from "@/presentation/store/use-profile";

interface ProfileFormValues {
  names: string;
  lastnames: string;
  phone: string;
  email: string;
  address: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const validationSchema = Yup.object().shape({
  names: Yup.string()
    .required("Los nombres son requeridos")
    .min(2, "Mínimo 2 caracteres"),
  lastnames: Yup.string()
    .required("Los apellidos son requeridos")
    .min(2, "Mínimo 2 caracteres"),
  phone: Yup.string()
    .required("El teléfono es requerido")
    .matches(/^[0-9]+$/, "Solo se aceptan números")
    .length(10, "Debe tener exactamente 10 dígitos"),
  email: Yup.string()
    .required("El correo es requerido")
    .email("Formato de email inválido"),
  address: Yup.string()
    .required("La dirección es requerida")
    .min(5, "Mínimo 5 caracteres"),
  currentPassword: Yup.string().when("newPassword", {
    is: (value: string) => Boolean(value && value.length > 0),
    then: (schema) =>
      schema.required(
        "Debes ingresar tu contraseña actual para poder cambiarla",
      ),
    otherwise: (schema) => schema.notRequired(),
  }),
  newPassword: Yup.string()
    .test(
      "min-if-provided",
      "Mínimo 6 caracteres",
      (value) => !value || value.length >= 6,
    )
    .test(
      "required-if-current",
      "Debes ingresar la nueva contraseña",
      function (value) {
        const currentPassword = this.parent?.currentPassword as string;
        if (currentPassword && currentPassword.length > 0 && !value) {
          return this.createError({
            message: "Debes ingresar la nueva contraseña",
          });
        }
        return true;
      },
    ),
  confirmPassword: Yup.string().when("newPassword", {
    is: (value: string) => Boolean(value && value.length > 0),
    then: (schema) =>
      schema
        .required("Debes confirmar la nueva contraseña")
        .oneOf(
          [Yup.ref("newPassword")],
          "Las contraseñas deben coincidir exactamente",
        ),
    otherwise: (schema) => schema.notRequired(),
  }),
});

const ProfileSettingScreen = () => {
  const { profile, isLoading, errorMessage, loadProfile, saveProfile } =
    useProfileStore();
  const { logout } = useAuthStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const initialValues = useMemo<ProfileFormValues>(
    () => ({
      names: profile?.names ?? "",
      lastnames: profile?.lastnames ?? "",
      phone: profile?.phone ?? "",
      email: profile?.email ?? "",
      address: profile?.address ?? "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }),
    [profile],
  );

  const handleExpiredSession = async () => {
    Alert.alert("Sesión expirada", "Por favor inicia sesión nuevamente");
    await logout();
    router.replace("/auth/Login");
  };

  return (
    <DrawerLayout withContainer={false} title="CONFIGURACIÓN DE PERFIL">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            validateOnChange={true}
            validateOnBlur={true}
            enableReinitialize={true}
            onSubmit={async (values, actions) => {
              if (!profile) {
                return;
              }

              const payload: UpdateProfilePayload = {};

              if (values.names !== profile.names) payload.names = values.names;
              if (values.lastnames !== profile.lastnames) {
                payload.lastnames = values.lastnames;
              }
              if (values.phone !== profile.phone) payload.phone = values.phone;
              if (values.email !== profile.email) payload.email = values.email;
              if (values.address !== profile.address) {
                payload.address = values.address;
              }

              const wantsPasswordChange =
                values.currentPassword.length > 0 ||
                values.newPassword.length > 0;

              if (wantsPasswordChange) {
                payload.currentPassword = values.currentPassword;
                payload.newPassword = values.newPassword;
              }

              if (Object.keys(payload).length === 0) {
                Alert.alert("Sin cambios", "No hay cambios para guardar");
                return;
              }

              setIsSubmitting(true);
              const result = await saveProfile(payload);
              setIsSubmitting(false);

              if (!result.ok) {
                const message = result.message || "Ocurrió un error al guardar";

                if (
                  result.status === 401 &&
                  (message.includes("Token expirado") ||
                    message.includes("Token inválido"))
                ) {
                  return handleExpiredSession();
                }

                Alert.alert("Error", message);
                return;
              }

              Alert.alert("Éxito", "Perfil actualizado correctamente");
              actions.resetForm({
                values: {
                  ...values,
                  currentPassword: "",
                  newPassword: "",
                  confirmPassword: "",
                },
              });
            }}
          >
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              touched,
              errors,
            }) => (
              <View className="items-center gap-6 mx-8 my-2">
                {isLoading ? (
                  <View className="flex-row items-center gap-2">
                    <ActivityIndicator size="small" color="#4CD964" />
                    <ThemedText className="text-sm">
                      Cargando perfil...
                    </ThemedText>
                  </View>
                ) : null}
                {errorMessage ? (
                  <ThemedText className="text-sm text-red-500">
                    {errorMessage}
                  </ThemedText>
                ) : null}
                <ThemedTextInput
                  nameInput="Nombres:"
                  placeholder="Nombres"
                  iconInto="person"
                  onChangeText={handleChange("names")}
                  onBlur={handleBlur("names")}
                  value={values.names}
                />
                {touched.names && errors.names ? (
                  <ThemedText className="self-start text-sm text-red-500">
                    {errors.names}
                  </ThemedText>
                ) : null}
                <ThemedTextInput
                  nameInput="Apellidos:"
                  placeholder="Apellidos"
                  iconInto="pricetag"
                  onChangeText={handleChange("lastnames")}
                  onBlur={handleBlur("lastnames")}
                  value={values.lastnames}
                />
                {touched.lastnames && errors.lastnames ? (
                  <ThemedText className="self-start text-sm text-red-500">
                    {errors.lastnames}
                  </ThemedText>
                ) : null}
                <ThemedTextInput
                  nameInput="Teléfono:"
                  placeholder="Teléfono"
                  iconInto="call"
                  onChangeText={handleChange("phone")}
                  onBlur={handleBlur("phone")}
                  value={values.phone}
                  keyboardType="phone-pad"
                />
                {touched.phone && errors.phone ? (
                  <ThemedText className="self-start text-sm text-red-500">
                    {errors.phone}
                  </ThemedText>
                ) : null}
                <ThemedTextInput
                  nameInput="Correo:"
                  placeholder="Correo"
                  iconInto="mail"
                  onChangeText={handleChange("email")}
                  onBlur={handleBlur("email")}
                  value={values.email}
                  keyboardType="email-address"
                />
                {touched.email && errors.email ? (
                  <ThemedText className="self-start text-sm text-red-500">
                    {errors.email}
                  </ThemedText>
                ) : null}
                <ThemedTextInput
                  nameInput="Dirección:"
                  placeholder="Dirección"
                  iconInto="home"
                  onChangeText={handleChange("address")}
                  onBlur={handleBlur("address")}
                  value={values.address}
                />
                {touched.address && errors.address ? (
                  <ThemedText className="self-start text-sm text-red-500">
                    {errors.address}
                  </ThemedText>
                ) : null}
                <ThemedTextInput
                  nameInput="Contraseña actual:"
                  iconInto="lock-closed"
                  secureTextEntry
                  onChangeText={handleChange("currentPassword")}
                  onBlur={handleBlur("currentPassword")}
                  value={values.currentPassword}
                />
                {touched.currentPassword && errors.currentPassword ? (
                  <ThemedText className="self-start text-sm text-red-500">
                    {errors.currentPassword}
                  </ThemedText>
                ) : null}
                <ThemedTextInput
                  nameInput="Contraseña nueva:"
                  iconInto="key"
                  secureTextEntry
                  onChangeText={handleChange("newPassword")}
                  onBlur={handleBlur("newPassword")}
                  value={values.newPassword}
                />
                {touched.newPassword && errors.newPassword ? (
                  <ThemedText className="self-start text-sm text-red-500">
                    {errors.newPassword}
                  </ThemedText>
                ) : null}
                <ThemedTextInput
                  nameInput="Confirmar contraseña:"
                  iconInto="checkmark-done-circle"
                  secureTextEntry
                  onChangeText={handleChange("confirmPassword")}
                  onBlur={handleBlur("confirmPassword")}
                  value={values.confirmPassword}
                />
                {touched.confirmPassword && errors.confirmPassword ? (
                  <ThemedText className="self-start text-sm text-red-500">
                    {errors.confirmPassword}
                  </ThemedText>
                ) : null}
                <View className="self-center w-5/6 mt-6">
                  <ThemedButton onPress={() => handleSubmit()}>
                    {isSubmitting ? "Guardando..." : "Guardar"}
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
