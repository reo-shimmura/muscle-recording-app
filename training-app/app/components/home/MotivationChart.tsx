'use client'

import { useMemo } from 'react';
import { Area, CartesianGrid, ReferenceLine } from 'recharts';
import { type ChartConfig } from '@/components/ui/chart';
import ScrollableTimeChart from '../charts/ScrollableTimeChart';
import { addDays, buildTimeAxis, formatTickLabel, formatWeekday, parseLocalDate } from '../../lib/chartTimeAxis';
import { toDailyPoints, WARNING_THRESHOLD, type MotivationPoint } from '../../lib/motivation';
import { toDateStr } from '../../lib/goalsProgress';
import { COLORS } from '../../constants/colors';

export type MotivationRange = 'week' | 'months';

interface Props {
  points: MotivationPoint[];
  today: string;
  range: MotivationRange;
}

const CHART_CONFIG: ChartConfig = {
  level: { label: 'モチベーション', color: COLORS.primary },
};

// 画面に一度に見せる日数。1週間は、左端の点と日付が切れないよう7点の間隔（6日）より少し広く取る
const VISIBLE_DAYS: Record<MotivationRange, number> = { week: 6.85, months: 60 };

// 100% の点の上にも吹き出しが入る余白
const TOP_MARGIN = 44;
const FILL_ID = 'motivation-fill';

/** モチベーションの折れ線。1週間は1日1点と曜日、2か月は滑らかな曲線と日付で見せる */
export default function MotivationChart({ points, today, range }: Props) {
  const isWeek = range === 'week';
  const data = useMemo(() => (isWeek ? toDailyPoints(points) : points), [isWeek, points]);
  const axis = useMemo(() => {
    // 記録を始めて1週間未満でも、7日分の幅を確保する
    const weekAgo = toDateStr(new Date(addDays(parseLocalDate(today), -6)));
    const start = isWeek && points[0].date > weekAgo ? weekAgo : null;
    return buildTimeAxis(points.map((p) => p.date), start, today, isWeek ? 6 : VISIBLE_DAYS.months);
  }, [isWeek, points, today]);
  if (!axis) return null;

  const lastIndex = data.length - 1;

  return (
    <ScrollableTimeChart
      config={CHART_CONFIG}
      data={data}
      axis={axis}
      visibleDays={VISIBLE_DAYS[range]}
      seriesKey="level"
      yDomain={[0, 100]}
      yTicks={[0, 50, 100]}
      yTickFormatter={(value) => `${value}%`}
      xTick={isWeek ? <WeekdayTick /> : undefined}
      xAxisHeight={isWeek ? 42 : undefined}
      topMargin={TOP_MARGIN}
      heightClass="h-[240px]"
    >
      <defs>
        <linearGradient id={FILL_ID} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-level)" stopOpacity={0.35} />
          <stop offset="100%" stopColor="var(--color-level)" stopOpacity={0.03} />
        </linearGradient>
      </defs>
      <CartesianGrid strokeDasharray="3 3" vertical={isWeek} />
      {!isWeek && <ReferenceLine y={WARNING_THRESHOLD} stroke={COLORS.warning} strokeDasharray="4 4" />}
      {/* monotone 補間は値の行き過ぎが起きず、100超えや不自然な凹みが出ない */}
      <Area
        type={isWeek ? 'linear' : 'monotone'}
        dataKey="level"
        name="モチベーション"
        stroke="var(--color-level)"
        strokeWidth={2}
        fill={`url(#${FILL_ID})`}
        fillOpacity={1}
        isAnimationActive={false}
        dot={({ cx, cy, index }: DotProps) =>
          index === lastIndex ? (
            <LatestDot key="latest" cx={cx} cy={cy} level={data[lastIndex].level} />
          ) : isWeek ? (
            <circle key={index} cx={cx} cy={cy} r={5} fill="var(--color-level)" />
          ) : (
            <g key={index} />
          )
        }
      />
    </ScrollableTimeChart>
  );
}

interface DotProps {
  cx?: number;
  cy?: number;
  index?: number;
}

/** 曜日と、その下に小さく日付を出す目盛り（位置と値は recharts が渡す） */
function WeekdayTick({ x = 0, y = 0, payload }: { x?: number; y?: number; payload?: { value: number } }) {
  if (!payload) return null;
  return (
    <text x={x} y={y} textAnchor="middle">
      <tspan x={x} dy="0.7em" fontSize={13} fontWeight={700} style={{ fill: 'var(--foreground)' }}>{formatWeekday(payload.value)}</tspan>
      <tspan x={x} dy="1.5em" fontSize={10} style={{ fill: 'var(--text-muted)' }}>{formatTickLabel(payload.value)}</tspan>
    </text>
  );
}

const BUBBLE = { width: 84, height: 26, gap: 14, right: 14 };

/** 最新の点の強調と、現在の値の吹き出し。点はグラフの右端にあるため、吹き出しは左に寄せる */
function LatestDot({ cx = 0, cy = 0, level }: { cx?: number; cy?: number; level: number }) {
  const bottom = cy - BUBBLE.gap;
  const left = cx + BUBBLE.right - BUBBLE.width;
  return (
    <g>
      <circle cx={cx} cy={cy} r={12} fill="var(--color-level)" opacity={0.2} />
      <circle cx={cx} cy={cy} r={6} fill="var(--color-level)" stroke="#fff" strokeWidth={2} />
      <rect x={left} y={bottom - BUBBLE.height} width={BUBBLE.width} height={BUBBLE.height} rx={13} fill="#dc2626" />
      <path d={`M${cx - 6} ${bottom - 1}h10l-5 6z`} fill="#dc2626" />
      <text x={left + BUBBLE.width / 2} y={bottom - BUBBLE.height / 2} dy="0.35em" textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: '#fff' }}>
        今日 {Math.round(level)}%
      </text>
    </g>
  );
}
