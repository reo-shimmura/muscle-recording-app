import { NumberInput } from '@/components/ui/number-input';

interface Props {
  durationMinutes: number;
  distanceKm: number;
  onDurationChange: (value: number) => void;
  onDistanceChange: (value: number) => void;
}

/** 有酸素種目の入力（時間は必須、距離は任意） */
export default function CardioFields({ durationMinutes, distanceKm, onDurationChange, onDistanceChange }: Props) {
  return (
    <div className="record-panel record-columns element-container">
      <div>
        <label htmlFor="cardio-duration">時間（分）</label>
        <NumberInput id="cardio-duration" min="0" value={durationMinutes} onChange={onDurationChange} required />
      </div>
      <div>
        <label htmlFor="cardio-distance">距離（km・任意）</label>
        <NumberInput id="cardio-distance" min="0" step="0.01" value={distanceKm} onChange={onDistanceChange} placeholder="例: 5.2" />
      </div>
    </div>
  );
}
