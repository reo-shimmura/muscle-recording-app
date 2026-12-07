'use client'

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import HeatmapGrid from './HeatmapGrid';
import { buildWeekdayHeatmap, countByWeekday, WEEKDAY_LABELS } from '../../lib/analysis/weekdayHeatmap';
import { toDateStr } from '../../lib/goalsProgress';
import type { TrainingRecord } from '../../types';
import { COLORS } from '../../constants/colors';
import Icon from '../Icon';

interface Props {
  records: TrainingRecord[];
}

// 表示する週数（スマホ幅でもマスが小さくなりすぎない程度）
const WEEKS = 16;

/** 2. 曜日別ヒートマップ：曜日×週のマスを負荷量の濃さで塗り、よくやる曜日・空きがちな曜日を見せる */
export default function WeekdayHeatmapCard({ records }: Props) {
  const today = toDateStr(new Date());
  const grid = useMemo(() => buildWeekdayHeatmap(records, today, WEEKS), [records, today]);
  const weekdayCounts = useMemo(() => countByWeekday(records), [records]);
  const maxCount = Math.max(...weekdayCounts);

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle><Icon name="daily-calendar" />曜日別ヒートマップ</CardTitle>
      </CardHeader>
      <CardContent>
        <HeatmapGrid grid={grid} today={today} />
        <div className="small-muted" style={{ fontSize: '0.75rem', margin: '0.25rem 0 0.75rem' }}>
          直近{WEEKS}週。右端が今週で、濃いほど負荷量が多い日です。
        </div>

        <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>曜日ごとの実施回数（全期間）</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center' }}>
          {weekdayCounts.map((count, i) => (
            <div key={WEEKDAY_LABELS[i]}>
              <div className="small-muted" style={{ fontSize: '0.75rem' }}>{WEEKDAY_LABELS[i]}</div>
              <div style={{ fontWeight: count === maxCount && count > 0 ? 800 : 400, color: count === 0 ? COLORS.warning : undefined }}>
                {count}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
