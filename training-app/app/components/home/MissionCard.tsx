import { Check } from 'lucide-react';
import Icon, { type IconName } from '../Icon';
import { buildDailyMissions, type MissionKey } from '../../lib/missions';
import { formatRecordDate } from '../../lib/recordDate';
import type { BodyWeight, FoodIntake, TrainingRecord } from '../../types';

interface Props {
  records: TrainingRecord[];
  bodyWeights: BodyWeight[];
  foodIntakes: FoodIntake[];
  today: string;
}

const MISSION_ICONS: Record<MissionKey, IconName> = {
  training: 'dumbbell',
  bodyWeight: 'scale',
  protein: 'shaker',
};

/** ホーム画面：今日のミッション3つの達成チェックと、全体の進捗バー */
export default function MissionCard({ records, bodyWeights, foodIntakes, today }: Props) {
  const missions = buildDailyMissions({ records, bodyWeights, foodIntakes }, today);
  const doneCount = missions.filter((m) => m.done).length;
  const { monthDay, weekday } = formatRecordDate(today);

  return (
    <section className="home-card home-mission">
      <div className="home-mission-head">
        <Icon name="calendar" size="1.6rem" style={{ marginRight: 0 }} />
        <h2>今日のミッション</h2>
        <span className="home-mission-date">{monthDay} ({weekday})</span>
      </div>
      <p className="home-mission-lead">
        {doneCount === missions.length ? 'すべて達成しました！この調子で続けましょう。' : '3つの目標を達成して、理想の自分に近づこう！'}
      </p>

      <ul className="home-mission-list">
        {missions.map(({ key, label, done }) => (
          <li key={key}>
            <span className="home-mission-icon">
              <Icon name={MISSION_ICONS[key]} size="1.9rem" style={{ marginRight: 0 }} />
            </span>
            <b>{label}</b>
            <span className="home-mission-check" data-done={done} role="img" aria-label={done ? '達成' : '未達成'}>
              {done && <Check size={18} strokeWidth={3.5} />}
            </span>
          </li>
        ))}
      </ul>

      <div className="home-mission-progress">
        <div
          className="home-mission-bar"
          role="progressbar"
          aria-label="今日のミッションの達成数"
          aria-valuemin={0}
          aria-valuemax={missions.length}
          aria-valuenow={doneCount}
        >
          <div style={{ width: `${(doneCount / missions.length) * 100}%` }} />
        </div>
        <b>{doneCount} / {missions.length}</b>
      </div>
    </section>
  );
}
