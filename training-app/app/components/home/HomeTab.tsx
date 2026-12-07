import { useMemo } from 'react';
import HomeHeader from './HomeHeader';
import MissionCard from './MissionCard';
import HabitRingCard from './HabitRingCard';
import GoalProgressCard from './GoalProgressCard';
import HeatmapCard from './HeatmapCard';
import { LastRecordCard, ProteinCard } from './StatCards';
import BodyWeightCard from './BodyWeightCard';
import MotivationCard from './MotivationCard';
import LastTrainedCard from './LastTrainedCard';
import { buildExerciseCategoryMap } from '../../constants/exercises';
import { buildHabitItems, buildLongTermItems, buildMonthlyItems } from '../../lib/goalItems';
import { toDateStr } from '../../lib/goalsProgress';
import { calcWeeklyGoalStreak } from '../../lib/streak';
import type { LongTermGoal, FrequencyGoal, TrainingRecord, CustomExercise, BodyWeight, FoodIntake } from '../../types';
import type { HabitGoals } from '../../hooks/useGoals';

interface Props {
  longTermGoals: LongTermGoal[];
  weeklyGoal: FrequencyGoal | null;
  monthlyGoals: FrequencyGoal[];
  records: TrainingRecord[];
  customExercisesWithCategory: CustomExercise[];
  onNavigateToGoals: () => void;
  onNavigateToRecord: () => void;
  onNavigateToRecords: () => void;
  onLogout: () => void;
  bodyWeights: BodyWeight[];
  habitGoals: HabitGoals;
  foodIntakes: FoodIntake[];
}

// ホームでは主要な目標のみ抜粋し、残りは目標管理タブに誘導する
const MAX_ITEMS = 3;

/** ホーム画面：今日のミッション・今週の習慣・記録のヒートマップ・体の状態・目標などを、カードを並べて一覧表示する */
export default function HomeTab({
  longTermGoals,
  weeklyGoal,
  monthlyGoals,
  records,
  customExercisesWithCategory,
  onNavigateToGoals,
  onNavigateToRecord,
  onNavigateToRecords,
  onLogout,
  bodyWeights,
  habitGoals,
  foodIntakes,
}: Props) {
  const today = toDateStr(new Date());

  const categoryMap = useMemo(
    () => buildExerciseCategoryMap(customExercisesWithCategory),
    [customExercisesWithCategory]
  );
  const habitItems = useMemo(
    () => buildHabitItems({ weeklyGoal, habitGoals, records, foodIntakes, bodyWeights }),
    [weeklyGoal, habitGoals, records, foodIntakes, bodyWeights]
  );
  // 長期目標は、達成率が低い（伸びしろが大きい）順に主要な目標だけを抜粋する
  const longTermItems = useMemo(() => buildLongTermItems(longTermGoals, records, MAX_ITEMS), [longTermGoals, records]);
  const monthlyItems = useMemo(
    () => buildMonthlyItems(monthlyGoals, records, categoryMap),
    [monthlyGoals, records, categoryMap]
  );
  const weeklyGoalStreak = useMemo(() => calcWeeklyGoalStreak(weeklyGoal, records), [weeklyGoal, records]);

  return (
    <div className="home-screen">
      <HomeHeader onAddRecord={onNavigateToRecord} onLogout={onLogout} />

      <MissionCard records={records} bodyWeights={bodyWeights} foodIntakes={foodIntakes} today={today} />
      <HabitRingCard items={habitItems} weeklyGoalStreak={weeklyGoalStreak} onNavigateToGoals={onNavigateToGoals} />
      <HeatmapCard records={records} />

      {/* 左に小さいカードを2枚、右に縦長の体重カード */}
      <div className="home-stats">
        <ProteinCard records={records} bodyWeights={bodyWeights} foodIntakes={foodIntakes} today={today} />
        <LastRecordCard records={records} today={today} />
        <BodyWeightCard bodyWeights={bodyWeights} />
      </div>

      <GoalProgressCard longTermItems={longTermItems} monthlyItems={monthlyItems} onShowAll={onNavigateToGoals} />
      <MotivationCard records={records} />
      <LastTrainedCard records={records} categoryMap={categoryMap} onShowAll={onNavigateToRecords} />
    </div>
  );
}
