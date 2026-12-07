import Icon from '../Icon';
import { BACK_SHAPES, FRONT_SHAPES, type FrontShape } from '../../constants/bodyShapes';

const pick = (...shapes: FrontShape[]) => shapes.map((s) => FRONT_SHAPES[s]);

// 人体図から切り取る範囲（viewBox）と、描く筋肉。腕は力こぶのアイコンを使うため含めない
const PART_SHAPES: Record<string, { viewBox: string; paths: string[] }> = {
  背中: { viewBox: '950 290 268 356', paths: Object.values(BACK_SHAPES) },
  // 左右を入れると小さくなりすぎるため、片方の肩だけを切り取る
  肩: { viewBox: '185 290 100 116', paths: pick('deltoids') },
  脚: { viewBox: '230 640 264 315', paths: pick('quadriceps', 'adductors') },
  胸: { viewBox: '248 310 232 132', paths: pick('chest') },
  腹筋: { viewBox: '250 410 226 310', paths: pick('abs', 'obliques') },
  有酸素: { viewBox: '240 960 244 280', paths: pick('calves', 'tibialis') },
};

/** 部位（カテゴリ）を表す小さい絵。図のない部位はダンベルにする */
export default function PartIcon({ category }: { category: string }) {
  const shape = PART_SHAPES[category];
  return (
    <span className="part-icon" aria-hidden="true">
      {shape ? (
        <svg viewBox={shape.viewBox}>
          {shape.paths.map((d, i) => <path key={i} d={d} />)}
        </svg>
      ) : (
        <Icon name={category === '腕' ? 'muscle' : 'dumbbell'} size="1.5rem" style={{ marginRight: 0 }} />
      )}
    </span>
  );
}
