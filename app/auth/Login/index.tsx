import CustomImage from "@/presentation/ui/image/CustomImage";
import ThemedButton from "@/presentation/ui/theme/components/themed-button";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import ThemedTextInput from "@/presentation/ui/theme/components/themed-text-input";
import { useThemeColor } from "@/presentation/ui/theme/hooks/use-theme-color";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuthStore } from "@/presentation/store/use-auth";

interface FormData {
  usuario: string;
  password: string;
}

interface FormErrors {
  usuario: string;
  password: string;
}

const Login = () => {
  const router = useRouter();
  const backgroundColor = useThemeColor({}, "background");
  const { login, status } = useAuthStore();

  // Estados del formulario
  const [formData, setFormData] = useState<FormData>({
    usuario: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({
    usuario: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/(drawer)/map");
    }
  }, [router, status]);

  // Validar campo usuario
  const validateUsuario = (usuario: string): string => {
    if (!usuario.trim()) {
      return "El usuario es requerido";
    }
    return "";
  };

  // Validar campo contraseña
  const validatePassword = (password: string): string => {
    if (!password) {
      return "La contraseña es requerida";
    }
    if (password.length < 6) {
      return "La contraseña debe tener mínimo 6 caracteres";
    }
    return "";
  };

  // Validar formulario completo
  const validateForm = (): boolean => {
    const usuarioError = validateUsuario(formData.usuario);
    const passwordError = validatePassword(formData.password);

    setErrors({
      usuario: usuarioError,
      password: passwordError,
    });

    return !usuarioError && !passwordError;
  };

  // Manejar cambios en usuario
  const handleUsuarioChange = (texto: string) => {
    setFormData({ ...formData, usuario: texto });
    if (errors.usuario) {
      setErrors({ ...errors, usuario: validateUsuario(texto) });
    }
  };

  // Manejar cambios en contraseña
  const handlePasswordChange = (texto: string) => {
    setFormData({ ...formData, password: texto });
    if (errors.password) {
      setErrors({ ...errors, password: validatePassword(texto) });
    }
  };

  // Manejar submit del formulario
  const handleLogin = async () => {
    // Si hay campos vacíos mostrar alerta
    if (!formData.usuario.trim() && !formData.password.trim()) {
      Alert.alert(
        "Campos requeridos",
        "Debe rellenar ambos campos para iniciar sesión",
      );
      return;
    }

    // Validar formulario
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    try {
      const result = await login(formData.usuario, formData.password);
      if (!result.ok) {
        setErrorMessage(result.message || "Usuario o contrasena incorrectos");
        return;
      }

      router.replace("/(drawer)/map");
    } catch (error) {
      Alert.alert("Error", "Ocurrió un error al iniciar sesión");
    } finally {
      setIsLoading(false);
    }
  };

  // Manejar navegación a registro
  const handleRegister = () => {
    router.push("/auth/Register");
  };

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: backgroundColor }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={{ backgroundColor: backgroundColor }}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: 27,
          }}
        >
          <View className="items-center w-full gap-6 mx-8 my-2">
            {/* Título */}
            <ThemedText type="h1" className="font-bold">
              INICIAR SESIÓN
            </ThemedText>

            {/* Imagen */}
            <CustomImage
              width={248}
              height={213}
              source={require("../../../assets/images/auth/image-login.jpg")}
              className="overflow-hidden rounded-full"
            />

            {/* Branding */}
            <ThemedText type="h1" className="font-bold">
              EcoRutas
            </ThemedText>
            <ThemedText className="px-4 text-lg text-center">
              Ruta ecológica de recolección en Sincelejo
            </ThemedText>

            {/* Campo Usuario */}
            <View className="flex items-center w-full ">
              <View className="w-full">
                <ThemedTextInput
                  placeholder="Usuario"
                  icon="finger-print"
                  value={formData.usuario}
                  onChangeText={handleUsuarioChange}
                  editable={!isLoading}
                />
                {errors.usuario ? (
                  <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                    {errors.usuario}
                  </ThemedText>
                ) : null}
              </View>

              {/* Campo Contraseña */}
              <View className="w-full">
                <ThemedTextInput
                  placeholder="Contraseña"
                  icon="lock-closed"
                  secureTextEntry={true}
                  value={formData.password}
                  onChangeText={handlePasswordChange}
                  editable={!isLoading}
                />
                {errors.password ? (
                  <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                    {errors.password}
                  </ThemedText>
                ) : null}
              </View>
            </View>

            {/* Botón Entrar */}
            <View className="flex items-center w-full px-4">
              {errorMessage ? (
                <ThemedText className="mb-2 text-sm text-red-500">
                  {errorMessage}
                </ThemedText>
              ) : null}
              <ThemedButton onPress={handleLogin} disabled={isLoading}>
                {isLoading ? "Cargando..." : "Entrar"}
              </ThemedButton>
            </View>

            {/* Link Registrarse */}
            <Pressable onPress={handleRegister}>
              <ThemedText type="semi-bold">Registrarse</ThemedText>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
