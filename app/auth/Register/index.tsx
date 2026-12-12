import CustomImage from "@/presentation/ui/image/CustomImage";
import ThemedButton from "@/presentation/ui/theme/components/themed-button";
import ThemedDropdown from "@/presentation/ui/theme/components/themed-dropdown";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import ThemedTextInput from "@/presentation/ui/theme/components/themed-text-input";
import { useThemeColor } from "@/presentation/ui/theme/hooks/use-theme-color";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useFormik } from "formik";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from "yup";

import { authRegister } from "@/core/auth/actions/auth-actions";
import { getZones } from "@/core/zones/actions/get-zones";
import LocationPicker from "@/presentation/ui/map/LocationPicker";

// Opciones para dropdowns
const IDENTIFICATION_TYPES = [
  { label: "Cédula de Ciudadanía", value: "CC" },
  { label: "Cédula de Extranjería", value: "CE" },
  { label: "Pasaporte", value: "PASSPORT" },
  { label: "Tarjeta de Identidad", value: "TI" },
];

// Esquema de validación con Yup
const validationSchema = Yup.object().shape({
  numeroIdentificacion: Yup.string()
    .required("El número de identificación es requerido")
    .matches(/^[0-9]+$/, "Solo se aceptan números")
    .min(6, "Mínimo 6 dígitos")
    .max(10, "Máximo 10 dígitos"),
  tipoIdentificacion: Yup.string().required(
    "Debe seleccionar un tipo de identificación",
  ),
  nombres: Yup.string()
    .required("Los nombres son requeridos")
    .min(3, "Mínimo 3 caracteres"),
  apellidos: Yup.string()
    .required("Los apellidos son requeridos")
    .min(3, "Mínimo 3 caracteres"),
  telefono: Yup.string()
    .required("El número de teléfono es requerido")
    .matches(/^[0-9]+$/, "Solo se aceptan números")
    .length(10, "Debe tener exactamente 10 dígitos"),
  email: Yup.string()
    .required("El correo electrónico es requerido")
    .email("Formato de email inválido"),
  direccion: Yup.string()
    .required("La dirección de residencia es requerida")
    .min(5, "Mínimo 5 caracteres"),
  barrio: Yup.string().required("Debe seleccionar un barrio"),
  usuario: Yup.string()
    .required("El usuario es requerido")
    .matches(/^\S+$/, "El usuario no puede contener espacios")
    .min(5, "Mínimo 5 caracteres")
    .max(10, "Máximo 10 caracteres"),
  password: Yup.string()
    .required("La contraseña es requerida")
    .min(6, "Mínimo 6 caracteres"),
  confirmPassword: Yup.string()
    .required("Debe confirmar la contraseña")
    .oneOf(
      [Yup.ref("password")],
      "Las contraseñas deben coincidir exactamente",
    ),
});

interface RegisterFormValues {
  numeroIdentificacion: string;
  tipoIdentificacion: string;
  nombres: string;
  apellidos: string;
  telefono: string;
  email: string;
  direccion: string;
  barrio: string;
  usuario: string;
  password: string;
  confirmPassword: string;
}

const Register = () => {
  const router = useRouter();
  const backgroundColor = useThemeColor({}, "background");
  const primaryColor = useThemeColor({}, "primary");
  const [isLoading, setIsLoading] = useState(false);
  const [locationPickerVisible, setLocationPickerVisible] = useState(false);
  const [pickedLocation, setPickedLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const zonesQuery = useQuery({
    queryKey: ["zones"],
    queryFn: async () => {
      const result = await getZones();
      if (!result.ok) {
        throw new Error(result.message || "No se pudieron cargar las zonas");
      }
      return result.zones;
    },
    retry: false,
  });

  useEffect(() => {
    if (zonesQuery.isError) {
      Alert.alert(
        "Error",
        "En este momento no es posible registrar usuarios. Por favor, inténtalo más tarde.",
      );
    }
  }, [zonesQuery.isError]);

  const zoneOptions = useMemo(
    () =>
      (zonesQuery.data ?? [])
        .filter((zone) => zone.routeidentification != null)
        .map((zone) => ({
          label: zone.name,
          value: zone.name,
        })),
    [zonesQuery.data],
  );

  const registerMutation = useMutation({
    mutationFn: authRegister,
  });

  // Inicializar formik
  const formik = useFormik<RegisterFormValues>({
    initialValues: {
      numeroIdentificacion: "",
      tipoIdentificacion: "",
      nombres: "",
      apellidos: "",
      telefono: "",
      email: "",
      direccion: "",
      barrio: "",
      usuario: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values) => {
      // Validar que todos los campos estén completados
      if (
        !values.numeroIdentificacion ||
        !values.tipoIdentificacion ||
        !values.nombres ||
        !values.apellidos ||
        !values.telefono ||
        !values.email ||
        !values.direccion ||
        !values.barrio ||
        !values.usuario ||
        !values.password ||
        !values.confirmPassword
      ) {
        Alert.alert("Campos requeridos", "Debe rellenar todos los campos");
        return;
      }

      // Validar que se haya seleccionado la ubicación en el mapa
      if (!pickedLocation) {
        Alert.alert(
          "Ubicación requerida",
          "Debe seleccionar la ubicación de su casa en el mapa para completar el registro.",
        );
        return;
      }

      setIsLoading(true);
      try {
        if (zonesQuery.isError) {
          return;
        }
        const result = await registerMutation.mutateAsync({
          identificationtype: values.tipoIdentificacion,
          identification: values.numeroIdentificacion,
          names: values.nombres,
          lastnames: values.apellidos,
          email: values.email,
          phone: values.telefono,
          address: values.direccion,
          neighborhood: values.barrio,
          userName: values.usuario,
          password: values.password,
          lat: pickedLocation.lat,
          lng: pickedLocation.lng,
        });

        if (!result.ok) {
          Alert.alert(
            "Error",
            result.message || "Ocurrió un error al registrarse",
          );
          return;
        }

        Alert.alert("Éxito", "¡Registro completado exitosamente!", [
          {
            text: "OK",
            onPress: () => {
              router.replace("/auth/Login");
            },
          },
        ]);
      } catch (error) {
        Alert.alert("Error", "Ocurrió un error al registrarse");
      } finally {
        setIsLoading(false);
      }
    },
  });

  // Obtener error de un campo (si existe)
  const getFieldError = (fieldName: keyof RegisterFormValues): string => {
    return (formik.touched[fieldName] && formik.errors[fieldName]) || "";
  };

  // Navegar de regreso a Login
  const handleBackPress = () => {
    router.back();
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: backgroundColor }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView style={{ backgroundColor: backgroundColor }}>
          {/* Header */}
          <View className="flex-row items-center justify-between gap-4 mx-4 my-4">
            <Pressable
              onPress={handleBackPress}
              className="items-center justify-center w-10 h-10"
            >
              <Ionicons name="arrow-back" size={28} color={primaryColor} />
            </Pressable>
            <ThemedText type="h1" className="flex-1 font-bold text-center">
              REGISTRARSE
            </ThemedText>
            <View className="w-10" />
          </View>

          {/* Imagen */}
          <View className="items-center px-4 mb-6">
            <CustomImage
              width={328}
              height={200}
              source={require("../../../assets/images/auth/image-register.png")}
              className="overflow-hidden rounded-[55.36px]"
            />
          </View>

          {/* Formulario */}
          <View className="items-center mx-4 mb-8">
            {/* Tipo de identificación */}
            <View className="w-full">
              <ThemedDropdown
                icon="layers"
                options={IDENTIFICATION_TYPES}
                placeholder="Tipo de identificación"
                value={formik.values.tipoIdentificacion}
                onChangeValue={formik.setFieldValue.bind(
                  null,
                  "tipoIdentificacion",
                )}
              />
              {getFieldError("tipoIdentificacion") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("tipoIdentificacion")}
                </ThemedText>
              )}
            </View>

            {/* Número de identificación */}
            <View className="w-full">
              <ThemedTextInput
                placeholder="Número de identificación"
                icon="finger-print"
                value={formik.values.numeroIdentificacion}
                onChangeText={formik.handleChange("numeroIdentificacion")}
                onBlur={formik.handleBlur("numeroIdentificacion")}
                editable={!isLoading}
                keyboardType="numeric"
              />
              {getFieldError("numeroIdentificacion") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("numeroIdentificacion")}
                </ThemedText>
              )}
            </View>

            {/* Nombres */}
            <View className="w-full">
              <ThemedTextInput
                placeholder="Nombres"
                icon="person"
                value={formik.values.nombres}
                onChangeText={formik.handleChange("nombres")}
                onBlur={formik.handleBlur("nombres")}
                editable={!isLoading}
              />
              {getFieldError("nombres") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("nombres")}
                </ThemedText>
              )}
            </View>

            {/* Apellidos */}
            <View className="w-full">
              <ThemedTextInput
                placeholder="Apellidos"
                icon="pricetag"
                value={formik.values.apellidos}
                onChangeText={formik.handleChange("apellidos")}
                onBlur={formik.handleBlur("apellidos")}
                editable={!isLoading}
              />
              {getFieldError("apellidos") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("apellidos")}
                </ThemedText>
              )}
            </View>

            {/* Número de teléfono */}
            <View className="w-full">
              <ThemedTextInput
                placeholder="Número de teléfono"
                icon="call"
                value={formik.values.telefono}
                onChangeText={formik.handleChange("telefono")}
                onBlur={formik.handleBlur("telefono")}
                editable={!isLoading}
                keyboardType="phone-pad"
              />
              {getFieldError("telefono") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("telefono")}
                </ThemedText>
              )}
            </View>

            {/* Email */}
            <View className="w-full">
              <ThemedTextInput
                placeholder="Correo electrónico"
                icon="mail"
                value={formik.values.email}
                onChangeText={formik.handleChange("email")}
                onBlur={formik.handleBlur("email")}
                editable={!isLoading}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {getFieldError("email") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("email")}
                </ThemedText>
              )}
            </View>

            {/* Barrio */}
            <View className="w-full">
              {zonesQuery.isLoading ? (
                <View className="flex-row items-center gap-2 px-4 py-2">
                  <ActivityIndicator size="small" color="#4CD964" />
                  <ThemedText className="text-sm">
                    Cargando barrios...
                  </ThemedText>
                </View>
              ) : null}
              <ThemedDropdown
                icon="map"
                options={zoneOptions}
                placeholder="Barrio"
                value={formik.values.barrio}
                onChangeValue={formik.setFieldValue.bind(null, "barrio")}
              />
              {getFieldError("barrio") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("barrio")}
                </ThemedText>
              )}
            </View>

            {/* Dirección */}
            <View className="w-full">
              <ThemedTextInput
                placeholder="Dirección de residencia"
                icon="home"
                value={formik.values.direccion}
                onChangeText={formik.handleChange("direccion")}
                onBlur={formik.handleBlur("direccion")}
                editable={!isLoading}
              />
              {getFieldError("direccion") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("direccion")}
                </ThemedText>
              )}
            </View>

            {/* Ubicación en el mapa */}
            <View className="flex-row items-center gap-2 p-3">
              <Ionicons
                name={pickedLocation ? "checkmark-circle" : "location"}
                size={28}
                color={pickedLocation ? primaryColor : primaryColor}
                style={{ marginRight: 10 }}
              />

              <Pressable
                onPress={() => setLocationPickerVisible(true)}
                disabled={isLoading}
                className="flex-1 px-4 py-4 bg-white rounded-full shadow-2xl dark:shadow-none dark:bg-gray-800"
              >
                <ThemedText className={pickedLocation ? "text-green-500" : ""}>
                  {pickedLocation
                    ? "Ubicación seleccionada"
                    : "Selecciona la ubicación de tu casa"}
                </ThemedText>
              </Pressable>
            </View>

            {/* Usuario */}
            <View className="w-full">
              <ThemedTextInput
                placeholder="Usuario"
                icon="person-circle"
                value={formik.values.usuario}
                onChangeText={formik.handleChange("usuario")}
                onBlur={formik.handleBlur("usuario")}
                editable={!isLoading}
                autoCapitalize="none"
              />
              {getFieldError("usuario") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("usuario")}
                </ThemedText>
              )}
            </View>

            {/* Contraseña */}
            <View className="w-full">
              <ThemedTextInput
                placeholder="Contraseña"
                icon="lock-closed"
                value={formik.values.password}
                onChangeText={formik.handleChange("password")}
                onBlur={formik.handleBlur("password")}
                editable={!isLoading}
                secureTextEntry={true}
              />
              {getFieldError("password") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("password")}
                </ThemedText>
              )}
            </View>

            {/* Confirmar contraseña */}
            <View className="w-full">
              <ThemedTextInput
                placeholder="Confirmar contraseña"
                icon="checkmark-done-circle"
                value={formik.values.confirmPassword}
                onChangeText={formik.handleChange("confirmPassword")}
                onBlur={formik.handleBlur("confirmPassword")}
                editable={!isLoading}
                secureTextEntry={true}
              />
              {getFieldError("confirmPassword") && (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("confirmPassword")}
                </ThemedText>
              )}
            </View>

            {/* Botón Registrarse */}
            <View className="flex items-center w-10/12 mt-6">
              <ThemedButton
                onPress={() => formik.handleSubmit()}
                disabled={isLoading}
              >
                {isLoading ? "Registrando..." : "Registrarse"}
              </ThemedButton>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <LocationPicker
        visible={locationPickerVisible}
        onCancel={() => setLocationPickerVisible(false)}
        onConfirm={(lat, lng) => {
          setPickedLocation({ lat, lng });
          setLocationPickerVisible(false);
        }}
        initialLocation={pickedLocation ?? undefined}
      />
    </SafeAreaView>
  );
};

export default Register;
