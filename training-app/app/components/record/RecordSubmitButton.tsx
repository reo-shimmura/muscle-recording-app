import { Check } from 'lucide-react';

interface Props {
  label: string;
  loading: boolean;
  disabled?: boolean;
}

/** 記録・保存の全幅ボタン。追加画面では下部ナビのすぐ上に留まる */
export default function RecordSubmitButton({ label, loading, disabled }: Props) {
  return (
    <div className="record-submit">
      <button type="submit" disabled={loading || disabled}>
        {loading ? <span className="spinner"></span> : <Check size={20} />}
        {label}
      </button>
    </div>
  );
}
