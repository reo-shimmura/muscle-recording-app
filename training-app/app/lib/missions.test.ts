import { describe, expect, it } from 'vitest';
import { buildDailyMissions } from './missions';
import type { BodyWeight, FoodIntake, TrainingRecord } from '../types';

const TODAY = '2026-12-07';
const record = (date: string): TrainingRecord => ({ date, exercise: 'ベンチプレス', weight: 60, reps: 8, sets: 3, memo: '' });
const weight = (date: string): BodyWeight => ({ id: 1, date, weight_kg: 70 });
const food = (date: string, food_key: string): FoodIntake => ({ id: 1, date, food_key, quantity: 30, protein_g: 20 });
const doneKeys = (...args: Parameters<typeof buildDailyMissions>) =>
  buildDailyMissions(...args).filter((m) => m.done).map((m) => m.key);

describe('buildDailyMissions', () => {
  it('記録がなければ3つとも未達成で返す', () => {
    const missions = buildDailyMissions({ records: [], bodyWeights: [], foodIntakes: [] }, TODAY);
    expect(missions.map((m) => [m.label, m.done])).toEqual([['筋トレ', false], ['体重測定', false], ['プロテイン摂取', false]]);
  });

  it('その日の記録がある項目を達成にする', () => {
    const sources = { records: [record(TODAY)], bodyWeights: [weight(TODAY)], foodIntakes: [food(TODAY, 'protein_powder')] };
    expect(doneKeys(sources, TODAY)).toEqual(['training', 'bodyWeight', 'protein']);
  });

  it('別の日の記録は数えない', () => {
    const sources = { records: [record('2026-12-06')], bodyWeights: [weight('2026-12-08')], foodIntakes: [food('2026-12-06', 'protein_powder')] };
    expect(doneKeys(sources, TODAY)).toEqual([]);
  });

  it('プロテイン以外の食品だけではプロテイン摂取を達成にしない', () => {
    expect(doneKeys({ records: [], bodyWeights: [], foodIntakes: [food(TODAY, 'egg')] }, TODAY)).toEqual([]);
  });
});
