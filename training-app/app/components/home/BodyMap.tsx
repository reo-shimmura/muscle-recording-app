import Icon from '../Icon';
import { BACK_SHAPES, BODY_OUTLINE, FRONT_SHAPES, type FrontShape } from '../../constants/bodyShapes';
import { formatRecordDate } from '../../lib/recordDate';
import type { LastTrained } from '../../lib/analysis/lastTrained';

interface PartView {
  side: 'left' | 'right';
  /** 札の中心の高さ（図の座標） */
  labelY: number;
  /** 引き出し線の先（図の座標） */
  point: [number, number];
  /** 人体図で塗る部分 */
  shapes: FrontShape[];
  /** 札の小さい絵。viewBox で切り取る範囲を指定する */
  icon: { viewBox: string; paths: string[] } | 'muscle';
}

// 図全体の大きさと、その中での人体の位置。札の幅は home-screen.css の .body-map-label（30%）と揃える
const WIDTH = 1040;
const HEIGHT = 1270;
const BODY_OFFSET = 'translate(158 -90)';
const LABEL_WIDTH = WIDTH * 0.3;

const pick = (...shapes: FrontShape[]) => shapes.map((s) => FRONT_SHAPES[s]);

const PART_VIEWS: Record<string, PartView> = {
  背中: {
    side: 'left', labelY: 80, point: [462, 207], shapes: ['trapezius'],
    icon: { viewBox: '950 290 268 356', paths: Object.values(BACK_SHAPES) },
  },
  肩: {
    side: 'left', labelY: 275, point: [390, 258], shapes: ['deltoids'],
    // 左右を入れると小さくなりすぎるため、片方の肩だけを切り取る
    icon: { viewBox: '185 290 100 116', paths: pick('deltoids') },
  },
  腕: { side: 'left', labelY: 470, point: [361, 359], shapes: ['biceps', 'triceps', 'forearm'], icon: 'muscle' },
  脚: {
    side: 'left', labelY: 830, point: [426, 721], shapes: ['quadriceps', 'adductors'],
    icon: { viewBox: '230 640 264 315', paths: pick('quadriceps', 'adductors') },
  },
  胸: {
    side: 'right', labelY: 150, point: [592, 286], shapes: ['chest'],
    icon: { viewBox: '248 310 232 132', paths: pick('chest') },
  },
  腹筋: {
    side: 'right', labelY: 400, point: [556, 417], shapes: ['abs', 'obliques'],
    icon: { viewBox: '250 410 226 310', paths: pick('abs', 'obliques') },
  },
  // 有酸素は特定の部位ではないため、走るときによく使うすねとふくらはぎで表す
  有酸素: {
    side: 'right', labelY: 960, point: [607, 982], shapes: ['calves', 'tibialis'],
    icon: { viewBox: '240 960 244 280', paths: pick('calves', 'tibialis') },
  },
};

/** 最後に鍛えてからの日数を、塗りの濃さにする（最近ほど濃い。一度もなければ塗らない） */
function fillOpacity(daysAgo: number | null, alertDays: number): number {
  if (daysAgo === null) return 0;
  if (daysAgo >= alertDays) return 0.3;
  return daysAgo <= 2 ? 1 : 0.6;
}

interface Props {
  items: LastTrained[];
  /** この日数以上空いた部位を強調する */
  alertDays: number;
}

/** 人体図の部位から線を引き出し、最後に鍛えた日の札を左右に並べる */
export default function BodyMap({ items, alertDays }: Props) {
  const parts = items.flatMap((item) => {
    const view = PART_VIEWS[item.category];
    return view ? [{ ...item, view }] : [];
  });

  return (
    <div className="body-map">
      {/* 日付は札で読めるので、図は読み上げの対象から外す */}
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
        <g transform={BODY_OFFSET}>
          <path className="body-map-outline" d={BODY_OUTLINE} />
          {Object.entries(FRONT_SHAPES).map(([name, d]) => <path key={name} className="body-map-base" d={d} />)}
          {parts.map(({ category, daysAgo, view }) => (
            <g key={category} className="body-map-active" opacity={fillOpacity(daysAgo, alertDays)}>
              {pick(...view.shapes).map((d, i) => <path key={i} d={d} />)}
            </g>
          ))}
        </g>
        {parts.map(({ category, view }) => <Leader key={category} view={view} />)}
      </svg>

      <ul>
        {parts.map(({ category, lastDate, daysAgo, view }) => (
          <li
            key={category}
            className="body-map-label"
            data-side={view.side}
            data-alert={daysAgo === null || daysAgo >= alertDays}
            style={{ top: `${(view.labelY / HEIGHT) * 100}%` }}
          >
            <span className="body-map-icon"><PartIcon icon={view.icon} /></span>
            <div>
              <b>{category}</b>
              <span>{dateLabel(lastDate)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function dateLabel(date: string | null): string {
  if (!date) return '未実施';
  const { monthDay, weekday } = formatRecordDate(date);
  return `${monthDay} (${weekday})`;
}

/** 札から部位への引き出し線 */
function Leader({ view: { side, labelY, point: [x, y] } }: { view: PartView }) {
  const startX = side === 'left' ? LABEL_WIDTH : WIDTH - LABEL_WIDTH;
  const bendX = startX + (side === 'left' ? 25 : -25);
  return (
    <g className="body-map-leader">
      <polyline points={`${startX},${labelY} ${bendX},${labelY} ${x},${y}`} />
      <circle cx={x} cy={y} r={11} />
    </g>
  );
}

function PartIcon({ icon }: { icon: PartView['icon'] }) {
  if (icon === 'muscle') return <Icon name="muscle" size="1.5rem" style={{ marginRight: 0 }} />;
  return (
    <svg viewBox={icon.viewBox} aria-hidden="true">
      {icon.paths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}
