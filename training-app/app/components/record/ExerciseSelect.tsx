import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import Icon from '../Icon';
import { DEFAULT_EXERCISES } from '../../constants/exercises';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { CustomExercise } from '../../types';

interface Props {
  value: string;
  newValue: string;
  newCategory: string;
  customExercises: string[];
  customExercisesWithCategory: CustomExercise[];
  onSelectChange: (value: string) => void;
  onNewValueChange: (value: string) => void;
  onNewCategoryChange: (category: string) => void;
}

/** 既存種目の選択行。一覧にない種目は、ボタンで開く入力欄から追加する（カテゴリ指定付き） */
export default function ExerciseSelect({
  value,
  newValue,
  newCategory,
  customExercises,
  customExercisesWithCategory,
  onSelectChange,
  onNewValueChange,
  onNewCategoryChange,
}: Props) {
  const [addingNew, setAddingNew] = useState(false);

  // 閉じるときは入力途中の新規種目を消す（見えない値が選択中の種目より優先されないように）
  const closeNew = () => {
    setAddingNew(false);
    onNewValueChange('');
    onNewCategoryChange('');
  };

  // デフォルトカテゴリ + カテゴリ付きカスタム種目を統合して表示
  const mergedByCategory: Record<string, string[]> = {};
  for (const [cat, exs] of Object.entries(DEFAULT_EXERCISES)) {
    mergedByCategory[cat] = [...exs];
  }
  for (const ex of customExercisesWithCategory) {
    if (mergedByCategory[ex.category]) {
      if (!mergedByCategory[ex.category].includes(ex.name)) {
        mergedByCategory[ex.category] = [...mergedByCategory[ex.category], ex.name];
      }
    } else {
      mergedByCategory[ex.category] = [ex.name];
    }
  }

  // カテゴリ候補（デフォルト + カスタムカテゴリ）
  const defaultCategoryKeys = Object.keys(DEFAULT_EXERCISES);
  const customCategoryKeys = Array.from(
    new Set(customExercisesWithCategory.map((e) => e.category))
  ).filter((c) => !defaultCategoryKeys.includes(c));
  const allCategoryKeys = [...defaultCategoryKeys, ...customCategoryKeys];

  return (
    <div className="element-container">
      <div className="record-label">種目</div>
      <Select value={value} onValueChange={(v) => onSelectChange(v ?? '')}>
        <SelectTrigger className="w-full" aria-label="種目">
          <Icon name="dumbbell" size="1.4rem" style={{ marginRight: 0 }} />
          <SelectValue>{(selected: string) => selected || '種目を選択'}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {Object.entries(mergedByCategory).map(([category, exercises]) => (
            <SelectGroup key={category}>
              <SelectLabel>{category}</SelectLabel>
              {exercises.map((ex) => (
                <SelectItem key={ex} value={ex}>{ex}</SelectItem>
              ))}
            </SelectGroup>
          ))}
          {customExercises.length > 0 && (
            <SelectGroup>
              <SelectLabel>カスタム</SelectLabel>
              {customExercises.map((ex) => (
                <SelectItem key={ex} value={ex}>{ex}</SelectItem>
              ))}
            </SelectGroup>
          )}
        </SelectContent>
      </Select>

      {addingNew ? (
        <div className="record-panel record-new-exercise">
          <div className="record-panel-title">
            <label htmlFor="new-exercise">新しい種目</label>
            <button type="button" className="record-icon-button" aria-label="新しい種目の入力をやめる" onClick={closeNew}>
              <X size={18} />
            </button>
          </div>
          <input
            id="new-exercise"
            type="text"
            placeholder="例: インクラインベンチプレス"
            value={newValue}
            onChange={(e) => onNewValueChange(e.target.value)}
          />
          <datalist id="category-suggestions">
            {allCategoryKeys.map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
          <input
            type="text"
            list="category-suggestions"
            aria-label="新しい種目のカテゴリ（任意）"
            placeholder="カテゴリ（任意：胸・背中・脚 など）"
            value={newCategory}
            onChange={(e) => onNewCategoryChange(e.target.value)}
          />
          <div className="small-muted">入力すると、上で選んだ種目より優先して保存されます。</div>
        </div>
      ) : (
        <button type="button" className="record-text-button" onClick={() => setAddingNew(true)}>
          <Plus size={16} />一覧にない種目を入力
        </button>
      )}
    </div>
  );
}
