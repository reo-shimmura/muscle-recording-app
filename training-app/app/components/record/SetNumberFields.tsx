import { NumberInput } from '@/components/ui/number-input';

type Field = 'weight' | 'reps' | 'sets';

interface Props {
  item: Record<Field, number>;
  onChange: (field: Field, value: number) => void;
}

const FIELDS: { field: Field; label: string; min: string; step?: string }[] = [
  { field: 'weight', label: '重量 (kg)', min: '0', step: '0.5' },
  { field: 'reps', label: '回数', min: '1' },
  { field: 'sets', label: 'セット数', min: '1' },
];

/** 1種目分の重量・回数・セット数を横に並べた入力（セット登録・記録の編集で共通） */
export default function SetNumberFields({ item, onChange }: Props) {
  return (
    <div className="record-columns">
      {FIELDS.map(({ field, label, min, step }) => (
        <label key={field}>
          {label}
          <NumberInput min={min} step={step} value={item[field]} onChange={(value) => onChange(field, value)} required />
        </label>
      ))}
    </div>
  );
}
