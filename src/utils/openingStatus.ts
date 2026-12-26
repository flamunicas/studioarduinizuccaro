import { OPENING_HOURS } from '../data/clinicData';

export interface ClinicLiveStatus {
  isOpen: boolean;
  todayIndex: number;
  label: string;
  detail: string;
}

export function getClinicLiveStatus(now: Date = new Date()): ClinicLiveStatus {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Rome',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '9');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const todayIndex = weekdayMap[weekdayPart] ?? 1;
  const currentMinutes = hour * 60 + minute;
  const todaySchedule = OPENING_HOURS.find((item) => item.dayIndex === todayIndex);

  if (
    todaySchedule &&
    todaySchedule.openMinutes !== null &&
    todaySchedule.closeMinutes !== null &&
    currentMinutes >= todaySchedule.openMinutes &&
    currentMinutes < todaySchedule.closeMinutes
  ) {
    const closeHour = String(Math.floor(todaySchedule.closeMinutes / 60)).padStart(2, '0');
    const closeMin = String(todaySchedule.closeMinutes % 60).padStart(2, '0');
    return {
      isOpen: true,
      todayIndex,
      label: 'Aperto ora',
      detail: `Oggi fino alle ${closeHour}:${closeMin}`,
    };
  }

  if (
    todaySchedule &&
    todaySchedule.openMinutes !== null &&
    currentMinutes < todaySchedule.openMinutes
  ) {
    const openHour = String(Math.floor(todaySchedule.openMinutes / 60)).padStart(2, '0');
    const openMin = String(todaySchedule.openMinutes % 60).padStart(2, '0');
    return {
      isOpen: false,
      todayIndex,
      label: 'Chiuso ora',
      detail: `Apre oggi alle ${openHour}:${openMin}`,
    };
  }

  return {
    isOpen: false,
    todayIndex,
    label: 'Chiuso ora',
    detail: todayIndex === 6 || todayIndex === 0 ? 'Riapre lunedì alle 08:30' : 'Riapre domani alle 08:30',
  };
}
