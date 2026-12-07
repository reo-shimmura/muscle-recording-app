import React from 'react';
import { Check, Plus, X } from 'lucide-react';
import SetNumberFields from './SetNumberFields';
import type { WorkoutSetItem } from '../../types';

interface Props {
  newTemplateName: string;
  newTemplateItems: WorkoutSetItem[];
  allExercisesFlat: string[];
  onNameChange: (name: string) => void;
  onItemsChange: React.Dispatch<React.SetStateAction<WorkoutSetItem[]>>;
  onAddRow: () => void;
  onRemoveRow: (index: number) => void;
  onSave: () => void;
}

/** 新規セットテンプレートを作成するフォーム */
export default function CreateSetForm({
  newTemplateName,
  newTemplateItems,
  allExercisesFlat,
  onNameChange,
  onItemsChange,
  onAddRow,
  onRemoveRow,
  onSave,
}: Props) {
  const handleItemChange = (index: number, field: keyof WorkoutSetItem, value: string | number) => {
    onItemsChange((prev) =>
      prev.map((row, rowIdx) => (rowIdx === index ? { ...row, [field]: value } : row))
    );
  };

  return (
    <div>
      <div className="element-container">
        <label htmlFor="template-name">セット名</label>
        <input
          id="template-name"
          type="text"
          value={newTemplateName}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="例: 胸トレA"
        />
      </div>

      <datalist id="exercise-list">
        {allExercisesFlat.map((ex) => (
          <option key={ex} value={ex} />
        ))}
      </datalist>

      {newTemplateItems.map((item, idx) => (
        <div className="record-panel element-container" key={`new-template-${idx}`}>
          <div className="record-panel-title">
            <label htmlFor={`template-exercise-${idx}`}>種目 {idx + 1}</label>
            {newTemplateItems.length > 1 && (
              <button type="button" className="record-icon-button" aria-label={`種目 ${idx + 1} を削除`} onClick={() => onRemoveRow(idx)}>
                <X size={18} />
              </button>
            )}
          </div>
          <input
            id={`template-exercise-${idx}`}
            type="text"
            list="exercise-list"
            value={item.exercise}
            onChange={(e) => handleItemChange(idx, 'exercise', e.target.value)}
            placeholder="例: ベンチプレス"
          />
          <SetNumberFields item={item} onChange={(field, value) => handleItemChange(idx, field, value)} />
        </div>
      ))}

      <button type="button" className="record-add-button element-container" onClick={onAddRow}>
        <Plus size={18} />種目を追加
      </button>

      <div className="record-submit">
        <button type="button" onClick={onSave}>
          <Check size={20} />セットを保存する
        </button>
      </div>
    </div>
  );
}
