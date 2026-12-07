'use client'

import { useMemo, useState } from 'react';
import MotivationChart, { type MotivationRange } from './MotivationChart';
import {
  calcMotivation,
  CONTINUITY_MIN_SESSIONS,
  CONTINUITY_WINDOW_DAYS,
  WARNING_THRESHOLD,
  type MotivationStatus,
} from '../../lib/motivation';
import { toDateStr } from '../../lib/goalsProgress';
import type { TrainingRecord } from '../../types';
import { COLORS } from '../../constants/colors';
import HomeCard from './HomeCard';

interface Props {
  records: TrainingRecord[];
}

// 画面に一度に見せる期間。これより前は横にスライドして見る
const RANGES: { id: MotivationRange; label: string }[] = [
  { id: 'week', label: '1週間' },
  { id: 'months', label: '2か月' },
];

const STATUS_VIEW: Record<MotivationStatus, { label: string; color: string; message: string }> = {
  good: { label: '好調', color: COLORS.success, message: 'いいペースで続いています！' },
  steady: { label: '維持', color: COLORS.caution, message: 'この調子をキープしましょう。' },
  warning: { label: '要注意', color: COLORS.warning, message: '少し間が空いています。軽めでも1回やってみましょう。' },
};

/**
 * 状態に応じた一言。継続し始めは値が低く「要注意」になりやすいため、
 * 継続中であれば「間が空いている」ではなく励ましの言葉にする。
 */
function statusMessage(base: string, status: MotivationStatus, continuousDays: number | null): string {
  if (status === 'warning' && continuousDays !== null) return '継続中です。続けるほど上がりやすくなります。';
  return base;
}

/** ホーム画面：忘却曲線のような形で、トレーニングの継続度（モチベーション）を表示する */
export default function MotivationCard({ records }: Props) {
  const today = toDateStr(new Date());
  const result = useMemo(() => calcMotivation(records, today), [records, today]);

  const [range, setRange] = useState<MotivationRange>('week');

  if (!result) {
    return (
      <HomeCard title="モチベーション" icon="chart-up">
        <div className="small-muted">トレーニングを記録すると、継続度の推移がここに表示されます。</div>
      </HomeCard>
    );
  }

  const view = STATUS_VIEW[result.status];

  return (
    <HomeCard
      title="モチベーション"
      icon="chart-up"
      action={
        <div className="home-range" role="group" aria-label="グラフの期間">
          {RANGES.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={range === id} onClick={() => setRange(id)}>{label}</button>
          ))}
        </div>
      }
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '2.25rem', fontWeight: 800, color: view.color, lineHeight: 1 }}>
          {Math.round(result.current)}<small style={{ fontSize: '1.1rem' }}>%</small>
        </span>
        <span style={{ fontWeight: 700, color: view.color }}>{view.label}</span>
        <span className="small-muted">
          {result.daysSinceLast === 0 ? '今日記録しました' : `最後の記録から${result.daysSinceLast}日`}
        </span>
      </div>
      <div className="small-muted">{statusMessage(view.message, result.status, result.continuousDays)}</div>
      <div style={{ marginBottom: '0.5rem', fontSize: '0.875rem' }}>
        {result.continuousDays !== null ? (
          <span style={{ color: COLORS.successText, fontWeight: 700 }}>継続中（{result.continuousDays}日目）</span>
        ) : (
          <span style={{ color: COLORS.warning, fontWeight: 700 }}>継続できていません</span>
        )}
        <span className="small-muted">
          {'　'}直近{CONTINUITY_WINDOW_DAYS}日で{result.recentSessions}回（週{CONTINUITY_MIN_SESSIONS}回で継続）
        </span>
      </div>

      <MotivationChart points={result.points} today={today} range={range} />

      <div className="home-note">横にスライドすると、過去の推移を見られます。</div>
      <details className="home-details">
        <summary>数値の見方</summary>
        週{CONTINUITY_MIN_SESSIONS}回以上で継続とみなし、続けるほど上がりやすくなります（3か月でほぼ100%）。
        記録が途切れると下がり、2週間空くと0%に戻ります。高いときほど下がりにくくなります（{WARNING_THRESHOLD}%未満は要注意で、2か月表示では点線で示します）。
      </details>
    </HomeCard>
  );
}
