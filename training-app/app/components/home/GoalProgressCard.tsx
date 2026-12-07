import GoalProgressList from './GoalProgressList';
import HomeCard from './HomeCard';
import type { GoalProgressItem } from '../../lib/goalItems';

interface Props {
  longTermItems: GoalProgressItem[];
  monthlyItems: GoalProgressItem[];
}

/** ホーム画面：長期・月間の目標の進捗を横棒で並べる。どちらも未設定なら表示しない */
export default function GoalProgressCard({ longTermItems, monthlyItems }: Props) {
  if (longTermItems.length === 0 && monthlyItems.length === 0) return null;

  return (
    <HomeCard title="目標の進捗" icon="trophy">
      <GoalProgressList icon="trophy" title="長期目標" items={longTermItems} />
      <GoalProgressList icon="calendar" title="月間目標（今月）" items={monthlyItems} twoColumns />
    </HomeCard>
  );
}
