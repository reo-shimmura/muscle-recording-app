import { describe, expect, it } from 'vitest';
import { formatRecordDate } from './recordDate';

describe('formatRecordDate', () => {
  it('月日（2桁）と曜日に分ける', () => {
    expect(formatRecordDate('2026-12-04')).toEqual({ monthDay: '12/04', weekday: '金' });
    expect(formatRecordDate('2027-01-03')).toEqual({ monthDay: '01/03', weekday: '日' });
  });

  it('形式が不正ならエラーにする', () => {
    expect(() => formatRecordDate('')).toThrow();
  });
});
