import DrawerLayout from "@/presentation/ui/layouts/DrawerLayout";
import Route from "@/presentation/ui/schedule/Route";
import ThemedText from "@/presentation/ui/theme/components/themed-text";
import { useThemeColor } from "@/presentation/ui/theme/hooks/use-theme-color";
import { useProfileStore } from "@/presentation/store/use-profile";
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

type RouteFrequency = "L-M-V" | "M-J-S";

interface RouteSchedule {
  id: number;
  routeName: string;
  hour: string;
  frequency: RouteFrequency;
}

const routeScheduleMap: Record<number, RouteSchedule> = {
  1: { id: 1, routeName: "Ruta 1", hour: "08:00 A.M.", frequency: "L-M-V" },
  2: { id: 2, routeName: "Ruta 2", hour: "10:00 A.M.", frequency: "M-J-S" },
};

const getWeekdaysForFrequency = (frequency: RouteFrequency) => {
  if (frequency === "L-M-V") {
    return [1, 3, 5];
  }
  return [2, 4, 6];
};

const formatDateKey = (date: Date) => date.toISOString().split("T")[0];

const generateMarkedDates = (frequency: RouteFrequency) => {
  const weekdays = getWeekdaysForFrequency(frequency);
  const markedDates: Record<string, { selected: boolean; marked: boolean }> = {};
  const today = new Date();
  const dayOfWeek = today.getDay();

  // Calcular el inicio de la semana vigente desde hoy hacia adelante.
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - ((dayOfWeek + 6) % 7));

  for (let i = dayOfWeek === 0 ? 0 : dayOfWeek; i < 7; i += 1) {
    const currentDate = new Date(weekStart);
    currentDate.setDate(weekStart.getDate() + i);

    if (currentDate < today) {
      continue;
    }

    if (weekdays.includes(currentDate.getDay())) {
      markedDates[formatDateKey(currentDate)] = {
        selected: true,
        marked: true,
      };
    }
  }

  return markedDates;
};

const ScheduleScreen = () => {
  const profile = useProfileStore((state) => state.profile);
  const loadProfile = useProfileStore((state) => state.loadProfile);
  const route = routeScheduleMap[profile?.routesIdentification ?? 1] ?? routeScheduleMap[1];

  React.useEffect(() => {
    if (!profile) {
      loadProfile();
    }
  }, [profile, loadProfile]);

  const markedDates = React.useMemo(
    () => generateMarkedDates(route.frequency),
    [route.frequency],
  );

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
            markedDates={markedDates}
          />
          <ThemedText type="h1" className="text-center">
            Hoy
          </ThemedText>
          <Route routeName={route.routeName} hour={route.hour} />
        </View>
      </ScrollView>
    </DrawerLayout>
  );
};

export default ScheduleScreen;
