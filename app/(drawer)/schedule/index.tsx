import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import Route from "@/presentation/ui/schedule/Route";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import { useThemeColor } from "@/presentation/ui/theme/hooks/use-theme-color";
import React from "react";
import { ScrollView, View } from "react-native";
import { Calendar, LocaleConfig } from "react-native-calendars";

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

const routes = [
  { id: 1, routeName: "Ruta 1", hour: "08:00 A.M." },
  { id: 2, routeName: "Ruta 2", hour: "10:00 A.M." },
  { id: 3, routeName: "Ruta 3", hour: "12:00 P.M." },
];

const ScheduleScreen = () => {
  const primaryColor = useThemeColor({}, "primary");
  const secondaryColor = useThemeColor({}, "secondary");
  const tertiaryColor = useThemeColor({}, "tertiary");

  return (
    <DrawerLayout withContainer={false} title="CALENDARIO DE RECOLECCIÓN">
      <ScrollView>
        <View className="gap-6 py-2 mx-8">
          <Calendar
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
              selectedDayBackgroundColor: "#00647A",
              selectedDayTextColor: "#fff",
              todayTextColor: "#000",
              todayBackgroundColor: secondaryColor,
              dayTextColor: "#000",
              textDisabledColor: "#000",
              dotColor: primaryColor,
              arrowColor: "#00647A",
            }}
            markedDates={{
              "2026-04-06": {
                selected: true,
                marked: true,
              },
              "2026-04-08": { marked: true },
              "2026-04-10": {
                selected: true,
                marked: true,
              },
            }}
          />
          <ThemedText type="h1" className="text-center">
            Hoy
          </ThemedText>
          {routes.map((route) => (
            <Route
              key={route.id}
              routeName={route.routeName}
              hour={route.hour}
            />
          ))}
        </View>
      </ScrollView>
    </DrawerLayout>
  );
};

export default ScheduleScreen;
