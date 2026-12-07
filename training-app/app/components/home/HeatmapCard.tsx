'use client'

import { useMemo, useState } from 'react';
import HeatmapGrid from '../analysis/HeatmapGrid';
import DayRecordsDialog from './DayRecordsDialog';
import HomeCard from './HomeCard';
import { buildWeekdayHeatmap } from '../../lib/analysis/weekdayHeatmap';
import { toDateStr } from '../../lib/goalsProgress';
import type { TrainingRecord } from '../../types';

interface Props {
  records: TrainingRecord[];
}

// 表示する週数（約3か月。スマホ幅で指で押せるマスの大きさを保つため、統計画面より短くする）
const WEEKS = 13;

/** ホーム画面：直近約3か月のトレーニングをヒートマップで見せる。記録のある日を押すと内容を表示する */
export default function HeatmapCard({ records }: Props) {
  const today = toDateStr(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const grid = useMemo(() => buildWeekdayHeatmap(records, today, WEEKS), [records, today]);
  const trainedDays = grid.flat().filter((cell) => cell.level > 0 && !cell.future).length;

  return (
    <HomeCard title="トレーニングの記録" icon="daily-calendar">
      <p className="home-note">直近{WEEKS}週で<b>{trainedDays}日</b>。色の付いた日を押すと内容を表示します。</p>
      <HeatmapGrid grid={grid} today={today} onSelect={setSelectedDate} />
      <DayRecordsDialog date={selectedDate} records={records} onClose={() => setSelectedDate(null)} />
    </HomeCard>
  );
}
