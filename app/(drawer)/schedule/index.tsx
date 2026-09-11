import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import Route from "@/presentation/ui/schedule/Route";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import { useThemeColor } from "@/presentation/ui/theme/hooks/use-theme-color";
import React, { useState } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";
import { Calendar, LocaleConfig } from "react-native-calendars";

import { useUserRouteQuery } from "@/core/schedule/hooks/use-user-route";
import {
  getCurrentWeekDatesForFrequency,
  WEEKDAY_MAP,
  splitFrequency,
} from "@/core/schedule/utils/get-current-week-dates";

LocaleConfig.locales["es"] = {
  monthNames: [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ],
  monthNamesShort: [
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sep",
    "Oct",
    "Nov",
    "Dic",
  ],
  dayNames: [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
  ],
  dayNamesShort: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
  today: "Hoy",
};

LocaleConfig.defaultLocale = "es";

const toDisplayHour = (value: string) => {
  const withoutSeconds = value.replace(/:00(?=\s*[ap]\.?(?:m\.?))$/i, "");
  const withoutTrailingSeconds = withoutSeconds.replace(/:00$/, "");
  return withoutTrailingSeconds.replace(/\b(a\.?m\.?|p\.?m\.?)\b/gi, (match) =>
    match.toUpperCase(),
  );
};

const formatDateKey = (date: Date) => date.toISOString().split("T")[0];

const DAY_NAMES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

const getDayName = (dateStr: string): string => {
  const date = new Date(dateStr + "T00:00:00");
  return DAY_NAMES[date.getDay()];
};

const isFrequencyOnDate = (frequency: string, dateStr: string): boolean => {
  const date = new Date(dateStr + "T00:00:00");
  const parts = splitFrequency(frequency);
  const weekdaySet = new Set(
    parts.map((v) => WEEKDAY_MAP[v]).filter((v) => v !== undefined),
  );
  return weekdaySet.has(date.getDay());
};

const ScheduleScreen = () => {
  const primaryColor = useThemeColor({}, "primary");
  const secondaryColor = useThemeColor({}, "secondary");
  const tertiaryColor = useThemeColor({}, "tertiary");

  const routeQuery = useUserRouteQuery();
  const route = routeQuery.data;

  const [selectedDate, setSelectedDate] = useState(formatDateKey(new Date()));

  const markedDates = React.useMemo(() => {
    if (!route?.frecuency) return {};
    const dates = getCurrentWeekDatesForFrequency(route.frecuency);
    return dates.reduce(
      (acc, date) => {
        acc[date] = {
          selected: true,
          marked: true,
          selectedColor: secondaryColor,
          selectedTextColor: "#fff",
        };
        return acc;
      },
      {} as Record<
        string,
        {
          selected: boolean;
          marked: boolean;
          selectedColor: string;
          selectedTextColor: string;
        }
      >,
    );
  }, [route?.frecuency, secondaryColor]);

  const isRouteOnSelectedDay = React.useMemo(
    () => (route ? isFrequencyOnDate(route.frecuency, selectedDate) : false),
    [route?.frecuency, selectedDate],
  );

  const selectedDayName = getDayName(selectedDate);

  const today = new Date();
  const dayOfWeek = today.getDay();
  const diffToMonday = (dayOfWeek + 6) % 7;
  const monday = new Date(today);
  monday.setDate(today.getDate() - diffToMonday);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const weekMinDate = formatDateKey(monday);
  const weekMaxDate = formatDateKey(sunday);

  const isToday = selectedDate === formatDateKey(today);

  return (
    <DrawerLayout withContainer={false} title="CALENDARIO DE RECOLECCIÓN">
      <ScrollView>
        <View className="gap-6 py-2 mx-8">
          <Calendar
            onDayPress={(day) => setSelectedDate(day.dateString)}
            minDate={weekMinDate}
            maxDate={weekMaxDate}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 16,
            }}
            theme={{
              backgroundColor: tertiaryColor,
              calendarBackground: tertiaryColor,
              monthTextColor: "#00647A",
              textSectionTitleColor: "#00647A",
              selectedDayBackgroundColor: secondaryColor,
              selectedDayTextColor: "#fff",
              todayTextColor: "#00647A",
              dayTextColor: "#000",
              textDisabledColor: "#000",
              dotColor: primaryColor,
              arrowColor: "#00647A",
            }}
            markedDates={markedDates}
          />
          <ThemedText type="h1" className="text-center">
            {isToday ? "Hoy" : selectedDayName}
          </ThemedText>
          {routeQuery.isLoading ? (
            <View className="flex-row items-center gap-2 justify-content">
              <ActivityIndicator size="small" color={primaryColor} />
              <ThemedText className="text-sm text-center">
                Cargando ruta...
              </ThemedText>
            </View>
          ) : null}
          {routeQuery.isError ? (
            <ThemedText className="text-sm text-center">
              {routeQuery.error instanceof Error
                ? routeQuery.error.message
                : "No fue posible cargar la ruta"}
            </ThemedText>
          ) : null}
          {!routeQuery.isLoading && !routeQuery.isError && !route ? (
            <ThemedText className="text-lg text-center">
              !Ups¡ al parecer no tienes una ruta asignada...
            </ThemedText>
          ) : null}
          {route && isRouteOnSelectedDay ? (
            <Route
              routeName={route.name}
              hour={toDisplayHour(route.startTime)}
            />
          ) : null}
          {route && !isRouteOnSelectedDay ? (
            <ThemedText className="text-lg text-center text-gray-500">
              {selectedDate === formatDateKey(new Date())
                ? "Hoy no pasa el camión recolector"
                : `El ${selectedDayName} no pasa el camión recolector`}
            </ThemedText>
          ) : null}
        </View>
      </ScrollView>
    </DrawerLayout>
  );
};

export default ScheduleScreen;
