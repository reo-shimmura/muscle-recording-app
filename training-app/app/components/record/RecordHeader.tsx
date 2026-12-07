import { ArrowLeft, Trash2 } from 'lucide-react';

interface Props {
  title: string;
  backLabel: string;
  onBack: () => void;
  trashLabel: string;
  onTrash: () => void;
  disabled?: boolean;
}

/** 記録の追加・編集画面の上部バー（戻る・タイトル・ゴミ箱） */
export default function RecordHeader({ title, backLabel, onBack, trashLabel, onTrash, disabled }: Props) {
  return (
    <div className="record-header">
      <button type="button" className="record-icon-button" aria-label={backLabel} title={backLabel} onClick={onBack} disabled={disabled}>
        <ArrowLeft size={22} />
      </button>
      <h2>{title}</h2>
      <button type="button" className="record-icon-button" aria-label={trashLabel} title={trashLabel} onClick={onTrash} disabled={disabled}>
        <Trash2 size={20} />
      </button>
    </div>
  );
}
