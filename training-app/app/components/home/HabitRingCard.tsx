import { ArrowUpRight } from 'lucide-react';
import HomeCard from './HomeCard';
import Icon, { type IconName } from '../Icon';
import { COLORS } from '../../constants/colors';
import { hasAnyGoal, type GoalProgressItem } from '../../lib/goalItems';

interface Props {
  /** 習慣（今週）：筋トレ・プロテイン摂取・体重計の記録。目標の有無にかかわらず常に3件 */
  items: GoalProgressItem[];
  /** 週間目標を何週連続で達成しているか */
  weeklyGoalStreak: number;
  onNavigateToGoals: () => void;
}

// 項目ごとの色とアイコン
const RING_VIEWS: Record<string, { color: string; icon: IconName }> = {
  training: { color: COLORS.primary, icon: 'dumbbell' },
  protein: { color: COLORS.protein, icon: 'shaker' },
  bodyWeight: { color: COLORS.bodyWeight, icon: 'scale' },
};

const SIZE = 180;
const STROKE = 15;
const RING_GAP = 5;

/** ホーム画面：今週の習慣3つの達成率を、1つの三重リングと数値で見せる */
export default function HabitRingCard({ items, weeklyGoalStreak, onNavigateToGoals }: Props) {
  const hasTarget = hasAnyGoal(items);

  return (
    <HomeCard
      title="今週の習慣"
      icon="target"
      action={
        <button type="button" className="home-icon-button" aria-label="目標管理を開く" title="目標管理を開く" onClick={onNavigateToGoals}>
          <ArrowUpRight size={20} />
        </button>
      }
    >
      <div className="home-rings">
        <div className="home-rings-figure">
          {/* 数値は右の一覧で読めるので、リングは読み上げの対象から外す */}
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
            {items.map((item, i) => (
              <Ring key={item.key} index={i} percent={item.percent} color={RING_VIEWS[item.key].color} />
            ))}
          </svg>
          <div className="home-rings-center">
            <Icon name="flame" size="1.2rem" color={weeklyGoalStreak > 0 ? COLORS.warning : 'var(--text-muted)'} style={{ marginRight: 0 }} />
            <span>{weeklyGoalStreak}週</span>
          </div>
        </div>

        <ul className="home-rings-legend">
          {items.map((item) => {
            const { color, icon } = RING_VIEWS[item.key];
            return (
              <li key={item.key}>
                <Icon name={icon} size="1.1rem" color={color} style={{ marginRight: 0 }} />
                <div>
                  <div className="home-rings-label">{item.label}</div>
                  {item.target === null ? (
                    <div className="small-muted">{item.current}{item.unit}・目標未設定</div>
                  ) : (
                    <div>
                      <b>{item.percent}%</b> <span className="small-muted">{item.current}/{item.target}{item.unit}</span>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="home-note">
        {hasTarget
          ? '中央の炎は、筋トレの週間目標の連続達成です。'
          : '右上の矢印から目標を設定すると、達成率がリングに表示されます。'}
      </p>
    </HomeCard>
  );
}

/** リング1本（index 0 が一番外側）。達成率の分だけ、12時の位置から時計回りに塗る */
function Ring({ index, percent, color }: { index: number; percent: number; color: string }) {
  const circle = {
    cx: SIZE / 2,
    cy: SIZE / 2,
    r: (SIZE - STROKE) / 2 - index * (STROKE + RING_GAP),
    fill: 'none',
    stroke: color,
    strokeWidth: STROKE,
  };
  return (
    <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}>
      <circle {...circle} opacity={0.13} />
      {percent > 0 && <circle {...circle} pathLength={100} strokeDasharray={`${percent} 100`} strokeLinecap="round" />}
    </g>
  );
}
