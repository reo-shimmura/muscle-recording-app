import type { BodyWeight, FoodIntake, TrainingRecord } from '../types';
import { powderIntakes } from './protein';

export type MissionKey = 'training' | 'bodyWeight' | 'protein';

export interface Mission {
  key: MissionKey;
  label: string;
  /** その日の記録があれば達成 */
  done: boolean;
}

interface MissionSources {
  records: TrainingRecord[];
  bodyWeights: BodyWeight[];
  foodIntakes: FoodIntake[];
}

/** 1日のミッション3つ（筋トレ・体重測定・プロテイン摂取）の達成状況を、その日の記録の有無から求める */
export function buildDailyMissions({ records, bodyWeights, foodIntakes }: MissionSources, date: string): Mission[] {
  const recordedOn = (items: { date: string }[]) => items.some((item) => item.date === date);
  return [
    { key: 'training', label: '筋トレ', done: recordedOn(records) },
    { key: 'bodyWeight', label: '体重測定', done: recordedOn(bodyWeights) },
    // 習慣「プロテイン摂取」と同じく、卵や肉は数えずプロテインを飲んだ日だけを達成とする
    { key: 'protein', label: 'プロテイン摂取', done: recordedOn(powderIntakes(foodIntakes)) },
  ];
}
