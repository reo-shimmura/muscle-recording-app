import { Plus } from 'lucide-react';
import WorkoutSetCard from './WorkoutSetCard';

interface SetRow {
  weight: number;
  reps: number;
}

interface Props {
  sets: SetRow[];
  onSetChange: (index: number, field: 'weight' | 'reps', value: number) => void;
  onSetDelete: (index: number) => void;
  onSetAdd: () => void;
}

/** セットの表（見出し＋1セット1行）と「セットを追加」ボタン */
export default function WorkoutSetList({ sets, onSetChange, onSetDelete, onSetAdd }: Props) {
  const deletable = sets.length > 1;
  return (
    <div className="record-panel element-container">
      <div className="record-label">セット</div>
      <div className="record-set-table" data-deletable={deletable}>
        <div className="record-set-row record-set-head" aria-hidden="true">
          <span />
          <span>重量 (kg)</span>
          <span>回数</span>
        </div>
        {sets.map((s, idx) => (
          <WorkoutSetCard
            key={idx}
            index={idx}
            setRow={s}
            showDelete={deletable}
            onChange={onSetChange}
            onDelete={onSetDelete}
          />
        ))}
      </div>
      <button type="button" className="record-add-button" onClick={onSetAdd}>
        <Plus size={18} />セットを追加
      </button>
    </div>
  );
}
