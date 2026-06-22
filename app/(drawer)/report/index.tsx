import CustomImage from "@/presentation/ui/image/CustomImage";
import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import ThemedButton from "@/presentation/ui/theme/components/themed-button";
import ThemedDropdown from "@/presentation/ui/theme/components/themed-dropdown";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import ThemedTextInput from "@/presentation/ui/theme/components/themed-text-input";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useFormik } from "formik";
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

import { createReport } from "@/core/report/actions/create-report";
import { getReportTypes } from "@/core/report/actions/get-report-types";
import { getColombiaDateTime } from "@/core/report/utils/get-colombia-date";
import { useThemeColor } from "@/presentation/ui/theme/hooks/use-theme-color";

const ReportScreen = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormDisabled, setIsFormDisabled] = useState(false);
  const primaryColor = useThemeColor({}, "primary");

  const createReportMutation = useMutation({
    mutationFn: createReport,
  });

  const reportTypesQuery = useQuery({
    queryKey: ["report-types"],
    queryFn: async () => {
      const result = await getReportTypes();
      if (!result.ok) {
        throw new Error(
          result.message || "No se pudieron cargar los tipos de reporte",
        );
      }
      return result.types;
    },
    retry: false,
  });

  useEffect(() => {
    if (reportTypesQuery.isError) {
      Alert.alert(
        "Error",
        "En este momento no es posible crear reportes. Por favor, inténtalo más tarde.",
      );
      setIsFormDisabled(true);
    }
  }, [reportTypesQuery.isError]);

  const typeOptions = useMemo(
    () =>
      (reportTypesQuery.data ?? []).map((type) => ({
        label: type.name,
        value: String(type.identification),
      })),
    [reportTypesQuery.data],
  );

  type ReportFormValues = {
    type: string;
    problem: string;
    address: string;
  };

  const validationSchema = Yup.object<ReportFormValues>().shape({
    type: Yup.string().required("El tipo de problema es requerido"),
    problem: Yup.string()
      .required("La descripción es requerida")
      .min(10, "Mínimo 10 caracteres")
      .max(120, "Máximo 120 caracteres"),
    address: Yup.string()
      .required("La dirección es requerida")
      .min(5, "Mínimo 5 caracteres"),
  });

  const formik = useFormik<ReportFormValues>({
    initialValues: {
      type: "",
      problem: "",
      address: "",
    },
    validationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values, actions) => {
      if (isFormDisabled) return;

      setIsSubmitting(true);
      const result = await createReportMutation.mutateAsync({
        type: values.type,
        problem: values.problem,
        address: values.address,
        date: getColombiaDateTime(),
      });
      setIsSubmitting(false);

      if (!result.ok) {
        Alert.alert("Error", result.message || "Ocurrió un error al enviar");
        return;
      }

      Alert.alert(
        "¡Gracias por tu reporte!",
        "Tu reporte ha sido enviado exitosamente.",
      );
      actions.resetForm();
    },
  });

  const getFieldError = (fieldName: keyof ReportFormValues) =>
    (formik.touched[fieldName] && formik.errors[fieldName]) || "";

  const handleSubmit = async () => {
    const errors = await formik.validateForm();
    formik.setTouched({
      type: true,
      problem: true,
      address: true,
    });

    if (Object.keys(errors).length > 0) {
      return;
    }

    formik.handleSubmit();
  };

  const isDisabled =
    isFormDisabled || reportTypesQuery.isLoading || isSubmitting;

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
                {reportTypesQuery.isLoading ? (
                  <ActivityIndicator size="small" color={primaryColor} />
                ) : null}
                <ThemedDropdown
                  options={typeOptions}
                  className="flex-1"
                  value={formik.values.type}
                  onChangeValue={(value) => formik.setFieldValue("type", value)}
                />
              </View>
              {getFieldError("type") ? (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("type")}
                </ThemedText>
              ) : null}
              <ThemedTextInput
                multiline
                numberOfLines={5}
                placeholder="Descripción del problema"
                aria-expanded
                value={formik.values.problem}
                onChangeText={formik.handleChange("problem")}
                onBlur={formik.handleBlur("problem")}
                editable={!isDisabled}
              />
              {getFieldError("problem") ? (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("problem")}
                </ThemedText>
              ) : null}
              <ThemedTextInput
                placeholder="Dirección"
                value={formik.values.address}
                onChangeText={formik.handleChange("address")}
                onBlur={formik.handleBlur("address")}
                editable={!isDisabled}
              />
              {getFieldError("address") ? (
                <ThemedText className="mt-1 ml-4 text-sm text-red-500">
                  {getFieldError("address")}
                </ThemedText>
              ) : null}
              <ThemedButton onPress={handleSubmit} disabled={isDisabled}>
                {isSubmitting ? "Enviando…" : "Enviar"}
              </ThemedButton>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </DrawerLayout>
  );
};

export default ReportScreen;
