import SetNumberFields from './SetNumberFields';
import type { WorkoutSetItem } from '../../types';

interface Props {
  item: WorkoutSetItem;
  index: number;
  onChange: (index: number, field: keyof WorkoutSetItem, value: string | number) => void;
}

/** セット一括記録時の1種目行（種目名・重量・回数・セット数の編集） */
export default function SetDraftItem({ item, index, onChange }: Props) {
  return (
    <div className="record-panel element-container">
      <label htmlFor={`draft-exercise-${index}`}>種目 {index + 1}</label>
      <input
        id={`draft-exercise-${index}`}
        type="text"
        value={item.exercise}
        onChange={(e) => onChange(index, 'exercise', e.target.value)}
        required
      />
      <SetNumberFields item={item} onChange={(field, value) => onChange(index, field, value)} />
    </div>
  );
}
