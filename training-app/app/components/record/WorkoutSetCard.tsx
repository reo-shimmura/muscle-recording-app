import { X } from 'lucide-react';
import { NumberInput } from '@/components/ui/number-input';

interface SetRow {
  weight: number;
  reps: number;
}

interface Props {
  index: number;
  setRow: SetRow;
  showDelete: boolean;
  onChange: (index: number, field: 'weight' | 'reps', value: number) => void;
  onDelete: (index: number) => void;
}

/** セット1行分の入力（重量・回数・削除ボタン） */
export default function WorkoutSetCard({ index, setRow, showDelete, onChange, onDelete }: Props) {
  const name = `${index + 1}セット目`;
  return (
    <div className="record-set-row">
      <span className="record-set-name">{name}</span>
      <NumberInput
        aria-label={`${name}の重量 (kg)`}
        inputMode="decimal"
        step="0.5"
        min="0"
        value={setRow.weight}
        onChange={(value) => onChange(index, 'weight', value)}
        required
      />
      <NumberInput
        aria-label={`${name}の回数`}
        inputMode="numeric"
        min="1"
        value={setRow.reps}
        onChange={(value) => onChange(index, 'reps', value)}
        required
      />
      {showDelete && (
        <button type="button" className="record-icon-button" aria-label={`${name}を削除`} onClick={() => onDelete(index)}>
          <X size={18} />
        </button>
      )}
    </div>
  );
}
