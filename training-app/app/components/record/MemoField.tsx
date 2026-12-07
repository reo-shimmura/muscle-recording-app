import { NotebookText } from 'lucide-react';

interface Props {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

/** メモの入力欄（任意） */
export default function MemoField({ id, value, onChange, placeholder }: Props) {
  return (
    <div className="element-container">
      <label htmlFor={id}>メモ（任意）</label>
      <div className="record-memo">
        <NotebookText size={18} aria-hidden="true" />
        <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      </div>
    </div>
  );
}
