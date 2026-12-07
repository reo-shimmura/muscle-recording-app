'use client'

import { Area, AreaChart, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import HomeCard from './HomeCard';
import type { BodyWeight } from '../../types';
import { COLORS } from '../../constants/colors';

interface Props {
  bodyWeights: BodyWeight[];
}

const CHART_CONFIG: ChartConfig = {
  weight_kg: { label: '体重 (kg)', color: COLORS.bodyWeight },
};

// グラフが見やすくなるよう、直近30件（概ね1か月分）だけを表示する
const CHART_HISTORY_LIMIT = 30;

/** ホーム画面：体重の最新値・前回比と、カードの下いっぱいに敷いた推移グラフ */
export default function BodyWeightCard({ bodyWeights }: Props) {
  const latest = bodyWeights[bodyWeights.length - 1] ?? null;
  const previous = bodyWeights[bodyWeights.length - 2] ?? null;
  const diff = latest && previous ? Math.round((latest.weight_kg - previous.weight_kg) * 10) / 10 : null;
  const chartData = bodyWeights.slice(-CHART_HISTORY_LIMIT);

  return (
    <HomeCard title="体重" icon="scale" color={COLORS.bodyWeight} className="home-weight">
      {latest ? (
        <>
          <div className="home-value">{latest.weight_kg}<small>kg</small></div>
          <div className="small-muted">
            {diff !== null && <div>前回比 {diff > 0 ? `+${diff}` : diff}kg</div>}
            {latest.date}
          </div>
        </>
      ) : (
        <p className="small-muted">「記録追加」の「体重」から記録できます。</p>
      )}

      {chartData.length >= 2 && (
        <ChartContainer config={CHART_CONFIG} className="home-weight-chart aspect-auto">
          <AreaChart data={chartData} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
            <XAxis dataKey="date" hide />
            <YAxis hide domain={['dataMin - 1', 'dataMax + 0.5']} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="weight_kg"
              stroke="var(--color-weight_kg)"
              strokeWidth={2}
              fill="var(--color-weight_kg)"
              fillOpacity={0.25}
              isAnimationActive={false}
            />
          </AreaChart>
        </ChartContainer>
      )}
    </HomeCard>
  );
}
