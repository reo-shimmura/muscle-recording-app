import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import HomeBandCard from './HomeBandCard';
import PartIcon from './PartIcon';
import Icon from '../Icon';
import type { GoalProgressItem } from '../../lib/goalItems';

interface Props {
  longTermItems: GoalProgressItem[];
  monthlyItems: GoalProgressItem[];
  onShowAll: () => void;
}

// 見出しのトロフィーの色（赤い背景の上で目立つ金色）
const TROPHY_COLOR = '#fbbf24';

/** ホーム画面：長期・月間の目標の進捗を1行ずつ並べる。どちらも未設定なら表示しない */
export default function GoalProgressCard({ longTermItems, monthlyItems, onShowAll }: Props) {
  if (longTermItems.length === 0 && monthlyItems.length === 0) return null;

  return (
    <HomeBandCard
      title="目標の進捗"
      lead="各目標の達成状況を確認できます"
      icon="trophy"
      iconColor={TROPHY_COLOR}
      onShowAll={onShowAll}
    >
      {longTermItems.length > 0 && (
        <section className="home-goals">
          <h3><Icon name="trophy" />長期目標</h3>
          {longTermItems.map((item) => (
            <GoalRow key={item.key} item={item} icon={<Icon name="dumbbell" size="1.6rem" style={{ marginRight: 0 }} />} />
          ))}
        </section>
      )}
      {monthlyItems.length > 0 && (
        <section className="home-goals">
          <h3><Icon name="calendar" />月間目標（今月）</h3>
          {/* 月間目標の項目名は部位名 */}
          {monthlyItems.map((item) => <GoalRow key={item.key} item={item} icon={<PartIcon category={item.label} />} />)}
        </section>
      )}
    </HomeBandCard>
  );
}

/** 目標1件：アイコン、項目名と実績/目標、進捗バー、達成率 */
function GoalRow({ item, icon }: { item: GoalProgressItem; icon: ReactNode }) {
  const achieved = item.percent >= 100;
  return (
    <div className="home-goal">
      <span className="home-goal-icon">{icon}</span>
      <div className="home-goal-main">
        <div className="home-goal-text">
          <b>{item.label}</b>
          <span>{item.current} / {item.target} {item.unit}</span>
        </div>
        <div
          className="home-goal-bar"
          role="progressbar"
          aria-label={item.label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.min(100, item.percent)}
        >
          <div style={{ width: `${Math.min(100, item.percent)}%` }} />
        </div>
      </div>
      <span className="home-goal-percent" data-achieved={achieved}>
        {achieved && <span className="home-goal-check"><Check size={11} strokeWidth={4} /></span>}
        {item.percent}%
      </span>
    </div>
  );
}
