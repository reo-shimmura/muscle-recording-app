'use client'

import { useMemo } from 'react';
import { calcLastTrainedByCategory } from '../../lib/analysis/lastTrained';
import { toDateStr } from '../../lib/goalsProgress';
import { DEFAULT_EXERCISES } from '../../constants/exercises';
import type { TrainingRecord } from '../../types';
import { COLORS } from '../../constants/colors';
import HomeCard from './HomeCard';

interface Props {
  records: TrainingRecord[];
  categoryMap: Record<string, string>;
}

// この日数以上空いた部位を強調する
const ALERT_DAYS = 7;

const CATEGORIES = Object.keys(DEFAULT_EXERCISES);

function daysLabel(daysAgo: number | null): string {
  if (daysAgo === null) return '未実施';
  if (daysAgo === 0) return '今日';
  return `${daysAgo}日前`;
}

/** ホーム画面：部位ごとに最後に鍛えた日を表示し、しばらくやっていない部位を知らせる */
export default function LastTrainedCard({ records, categoryMap }: Props) {
  const today = toDateStr(new Date());
  const items = useMemo(
    () => calcLastTrainedByCategory(records, categoryMap, CATEGORIES, today),
    [records, categoryMap, today]
  );

  return (
    <HomeCard title="部位ごとの最終実施日" icon="muscle" color={COLORS.warning}>
      <p className="home-note">空いている順に表示しています（{ALERT_DAYS}日以上はオレンジ）。</p>
      <div className="home-parts">
        {items.map(({ category, daysAgo }) => (
          <div key={category} className="home-part" data-alert={daysAgo === null || daysAgo >= ALERT_DAYS}>
            <b>{category}</b>
            <span>{daysLabel(daysAgo)}</span>
          </div>
        ))}
      </div>
    </HomeCard>
  );
}
