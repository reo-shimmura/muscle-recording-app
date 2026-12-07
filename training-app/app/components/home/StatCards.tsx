import HomeCard from './HomeCard';
import { diffDaysStr } from '../../lib/analysis/common';
import { dailyProteinTarget, sumProteinByDate } from '../../lib/protein';
import { COLORS } from '../../constants/colors';
import type { BodyWeight, FoodIntake, TrainingRecord } from '../../types';

interface ProteinProps {
  records: TrainingRecord[];
  bodyWeights: BodyWeight[];
  foodIntakes: FoodIntake[];
  today: string;
}

/** ホーム画面：今日のたんぱく質の合計と目安 */
export function ProteinCard({ records, bodyWeights, foodIntakes, today }: ProteinProps) {
  const total = sumProteinByDate(foodIntakes).get(today) ?? 0;
  const target = dailyProteinTarget(records, bodyWeights, today);

  return (
    <HomeCard title="たんぱく質" icon="shaker" color={COLORS.protein}>
      <div className="home-value">{total}<small>g</small></div>
      <div className="small-muted">{target ? `今日の目安 ${target.grams}g` : '体重を記録すると目安が出ます'}</div>
    </HomeCard>
  );
}

/** ホーム画面：最後にトレーニングしてから何日経ったか */
export function LastRecordCard({ records, today }: { records: TrainingRecord[]; today: string }) {
  // 未来の日付で登録した記録は数えない
  const last = records.reduce((latest, r) => (r.date <= today && r.date > latest ? r.date : latest), '');
  const days = last ? diffDaysStr(last, today) : null;

  return (
    <HomeCard title="最後の記録" icon="stopwatch" color={COLORS.success}>
      <div className="home-value">
        {days === null ? '—' : days === 0 ? '今日' : <>{days}<small>日前</small></>}
      </div>
      <div className="small-muted">{last || 'まだ記録がありません'}</div>
    </HomeCard>
  );
}
