import { parseLocalDate } from './chartTimeAxis';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

/** 'YYYY-MM-DD' を、日付カードに出す月日と曜日に分ける（例: 2026-12-04 → 12/04・金） */
export function formatRecordDate(date: string): { monthDay: string; weekday: string } {
  const weekday = WEEKDAYS[new Date(parseLocalDate(date)).getDay()];
  return { monthDay: date.slice(5).replace('-', '/'), weekday };
}
