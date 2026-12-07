import { Fragment } from 'react';
import { monthLabels, WEEKDAY_LABELS, type HeatCell, type HeatLevel } from '../../lib/analysis/weekdayHeatmap';
import { COLORS, primaryAlpha } from '../../constants/colors';

interface Props {
  /** 週（列）×曜日（行）のマス */
  grid: HeatCell[][];
  today: string;
  /** 指定すると、記録のある日を押せるようになる */
  onSelect?: (date: string) => void;
}

// 濃さごとの色（0 は記録なし）
const LEVEL_COLORS: Record<HeatLevel, string> = {
  0: 'rgba(148, 163, 184, 0.18)',
  1: primaryAlpha(0.25),
  2: primaryAlpha(0.45),
  3: primaryAlpha(0.7),
  4: primaryAlpha(1),
};

const LEVELS: HeatLevel[] = [0, 1, 2, 3, 4];

/** 曜日×週のヒートマップ。負荷量が多い日ほど濃く塗る（ホームと統計画面で共通） */
export default function HeatmapGrid({ grid, today, onSelect }: Props) {
  const months = monthLabels(grid);

  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `1.25rem repeat(${grid.length}, minmax(0, 1fr))`,
          gridTemplateRows: '1rem repeat(7, auto)',
          gridAutoFlow: 'column',
          gap: 3,
        }}
      >
        <span />
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="small-muted" style={{ fontSize: '0.7rem', lineHeight: 1, alignSelf: 'center' }}>
            {label}
          </div>
        ))}
        {grid.map((week, w) => (
          <Fragment key={week[0].date}>
            <span className="small-muted" style={{ fontSize: '0.7rem', lineHeight: 1, whiteSpace: 'nowrap', width: 0 }}>
              {months[w]}
            </span>
            {week.map((cell) => (
              <Cell key={cell.date} cell={cell} isToday={cell.date === today} onSelect={onSelect} />
            ))}
          </Fragment>
        ))}
      </div>

      <div className="small-muted" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 3, marginTop: 6, fontSize: '0.7rem' }}>
        少
        {LEVELS.map((level) => (
          <span key={level} style={{ width: 11, height: 11, borderRadius: 3, background: LEVEL_COLORS[level] }} />
        ))}
        多
      </div>
    </div>
  );
}

function Cell({ cell, isToday, onSelect }: { cell: HeatCell; isToday: boolean; onSelect?: (date: string) => void }) {
  const label = cell.level === 0 ? cell.date : `${cell.date}：負荷量 ${Math.round(cell.volume).toLocaleString()}kg`;
  const style = {
    display: 'block',
    minWidth: 0,
    padding: 0,
    aspectRatio: '1',
    borderRadius: 3,
    background: cell.future ? 'transparent' : LEVEL_COLORS[cell.level],
    outline: isToday ? `2px solid ${COLORS.primary}` : undefined,
  };
  // 記録のない日は押しても見るものがないので、ボタンにしない
  if (!onSelect || cell.level === 0 || cell.future) return <div title={label} style={style} />;
  return <button type="button" title={label} aria-label={label} style={style} onClick={() => onSelect(cell.date)} />;
}
