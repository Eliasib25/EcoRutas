const formatDateKey = (date: Date) => date.toISOString().split("T")[0];

export const WEEKDAY_MAP: Record<string, number> = {
  L: 1,
  LUN: 1,
  LUNES: 1,
  M: 2,
  MAR: 2,
  MARTES: 2,
  X: 3,
  MIE: 3,
  MIER: 3,
  MIERCOLES: 3,
  J: 4,
  JUE: 4,
  JUEVES: 4,
  V: 5,
  VIE: 5,
  VIER: 5,
  VIERNES: 5,
  S: 6,
  SAB: 6,
  SABADO: 6,
  D: 0,
  DOM: 0,
  DOMINGO: 0,
};

export const splitFrequency = (frequency: string) => {
  return frequency
    .split(/[\s,-]+/)
    .map((value) => value.trim().toUpperCase())
    .filter(Boolean);
};

export const getCurrentWeekDatesForFrequency = (frequency: string) => {
  const parts = splitFrequency(frequency);

  const weekdaySet = new Set(
    parts
      .map((value) => WEEKDAY_MAP[value])
      .filter((value) => value !== undefined),
  );

  const today = new Date();
  const dayOfWeek = today.getDay();
  const startOfWeek = new Date(today);
  const diffToMonday = (dayOfWeek + 6) % 7;

  startOfWeek.setDate(today.getDate() - diffToMonday);
  startOfWeek.setHours(0, 0, 0, 0);

  const dates: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const currentDate = new Date(startOfWeek);
    currentDate.setDate(startOfWeek.getDate() + i);

    if (weekdaySet.has(currentDate.getDay())) {
      dates.push(formatDateKey(currentDate));
    }
  }

  return dates;
};

export const isFrequencyOnToday = (frequency: string): boolean => {
  const parts = splitFrequency(frequency);
  const weekdaySet = new Set(
    parts
      .map((value) => WEEKDAY_MAP[value])
      .filter((value) => value !== undefined),
  );
  return weekdaySet.has(new Date().getDay());
};
