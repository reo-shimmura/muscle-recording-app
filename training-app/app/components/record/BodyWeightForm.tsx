'use client'

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import RecordSubmitButton from './RecordSubmitButton';
import type { BodyWeight } from '../../types';

interface Props {
  date: string;
  bodyWeights: BodyWeight[];
  loading: boolean;
  onSave: (date: string, weightKg: number) => Promise<boolean>;
  onDelete: (id: number) => void;
}

/** 記録追加タブ「体重」：選んだ日付の体重を記録する（ホーム画面にあった入力フォームを移したもの） */
export default function BodyWeightForm({ date, bodyWeights, loading, onSave, onDelete }: Props) {
  const [weightKg, setWeightKg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const latest = bodyWeights[bodyWeights.length - 1] ?? null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const value = Number(weightKg);
    if (!date || !weightKg || !Number.isFinite(value)) return;

    setSubmitting(true);
    const ok = await onSave(date, value);
    setSubmitting(false);
    if (ok) setWeightKg('');
  };

  const handleDeleteLatest = () => {
    if (!latest) return;
    if (window.confirm(`${latest.date} の体重記録（${latest.weight_kg}kg）を削除しますか？`)) {
      onDelete(latest.id);
    }
  };

  return (
    <div>
      {latest && (
        <div className="element-container">
          <label>最新の記録</label>
          <div className="row" style={{ alignItems: 'baseline', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{latest.weight_kg}kg</span>
            <span className="small-muted">{latest.date}</span>
            <Button type="button" variant="ghost" size="xs" onClick={handleDeleteLatest}>
              削除
            </Button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="record-panel element-container">
          <label htmlFor="body-weight-value">体重 (kg)</label>
          <input
            id="body-weight-value"
            type="number"
            step="0.1"
            min="1"
            max="500"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            required
          />
          <div className="small-muted" style={{ fontSize: '0.75rem' }}>同じ日付で記録すると、その日の体重を上書きします。</div>
        </div>
        <RecordSubmitButton label="記録する" loading={submitting || loading} />
      </form>
    </div>
  );
}
