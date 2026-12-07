import { formatWeekday, parseLocalDate } from './chartTimeAxis';

/** 'YYYY-MM-DD' を、日付カードに出す月日と曜日に分ける（例: 2026-12-04 → 12/04・金） */
export function formatRecordDate(date: string): { monthDay: string; weekday: string } {
  return { monthDay: date.slice(5).replace('-', '/'), weekday: formatWeekday(parseLocalDate(date)) };
}
