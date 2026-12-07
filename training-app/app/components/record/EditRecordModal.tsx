import { useMemo, useState } from 'react';
import ExerciseSelect from './ExerciseSelect';
import RecordHeader from './RecordHeader';
import RecordDateCard from './RecordDateCard';
import CardioFields from './CardioFields';
import SetNumberFields from './SetNumberFields';
import MemoField from './MemoField';
import RecordSubmitButton from './RecordSubmitButton';
import { buildExerciseCategoryMap, CARDIO_CATEGORY } from '../../constants/exercises';
import type { CustomExercise, TrainingRecord, AlertMessage } from '../../types';

interface Props {
  record: TrainingRecord;
  customExercises: string[];
  customExercisesWithCategory: CustomExercise[];
  loading: boolean;
  onSave: (id: number, updated: TrainingRecord) => Promise<boolean>;
  onSaveExercise: (name: string, category: string) => Promise<void>;
  onCancel: () => void;
  onDeleteRequest: (id: number) => void;
  showMessage: (msg: AlertMessage) => void;
}

/** 記録編集モーダル：日付・種目・数値・メモを自由に更新する */
export default function EditRecordModal({
  record,
  customExercises,
  customExercisesWithCategory,
  loading,
  onSave,
  onSaveExercise,
  onCancel,
  onDeleteRequest,
  showMessage,
}: Props) {
  const [date, setDate] = useState(record.date);
  const [exercise, setExercise] = useState(record.exercise);
  const [exerciseNew, setExerciseNew] = useState('');
  const [exerciseNewCategory, setExerciseNewCategory] = useState('');
  const [load, setLoad] = useState({ weight: record.weight, reps: record.reps, sets: record.sets });
  const [durationMinutes, setDurationMinutes] = useState(record.duration_minutes ?? 0);
  // 有酸素の距離（km）。任意項目で、0 のときは未入力として保存しない
  const [distanceKm, setDistanceKm] = useState(record.distance_km ?? 0);
  const [memo, setMemo] = useState(record.memo);

  const categoryMap = useMemo(
    () => buildExerciseCategoryMap(customExercisesWithCategory),
    [customExercisesWithCategory]
  );
  // 新規種目入力中はそのカテゴリ、既存種目選択中はマスタのカテゴリで判定する
  // カテゴリが不明な場合は編集前の記録が有酸素だったかどうかを引き継ぐ
  const activeCategory = exerciseNew.trim() ? exerciseNewCategory.trim() : (categoryMap[exercise] ?? '');
  const isCardio = activeCategory
    ? activeCategory === CARDIO_CATEGORY
    : record.duration_minutes != null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedExercise = exerciseNew.trim() || exercise.trim();
    if (!resolvedExercise) {
      showMessage({ type: 'error', text: '種目を選択または入力してください。' });
      return;
    }
    if (isCardio && durationMinutes <= 0) {
      showMessage({ type: 'error', text: '時間（分）を入力してください。' });
      return;
    }

    const updated: TrainingRecord = isCardio
      ? {
          ...record,
          date,
          exercise: resolvedExercise,
          weight: 0,
          reps: 0,
          sets: 0,
          duration_minutes: durationMinutes,
          distance_km: distanceKm > 0 ? distanceKm : null,
          memo: memo.trim(),
        }
      : {
          ...record,
          date,
          exercise: resolvedExercise,
          weight: Math.max(0, load.weight),
          reps: Math.max(1, load.reps),
          sets: Math.max(1, load.sets),
          duration_minutes: null,
          distance_km: null,
          memo: memo.trim(),
        };

    const success = await onSave(record.id ?? 0, updated);
    if (!success) return;

    if (exerciseNew.trim() && exerciseNewCategory.trim()) {
      await onSaveExercise(exerciseNew.trim(), exerciseNewCategory.trim());
    }
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content record-screen record-edit" role="dialog" aria-label="記録の編集" onClick={(e) => e.stopPropagation()}>
        <RecordHeader
          title="記録の編集"
          backLabel="編集をやめる"
          onBack={onCancel}
          trashLabel="この記録を削除"
          onTrash={() => record.id !== undefined && onDeleteRequest(record.id)}
          disabled={loading}
        />
        <form onSubmit={handleSubmit}>
          <RecordDateCard date={date} onChange={setDate} icon="dumbbell" message="記録の内容を編集できます" />
          <ExerciseSelect
            value={exercise}
            newValue={exerciseNew}
            newCategory={exerciseNewCategory}
            customExercises={customExercises}
            customExercisesWithCategory={customExercisesWithCategory}
            onSelectChange={setExercise}
            onNewValueChange={setExerciseNew}
            onNewCategoryChange={setExerciseNewCategory}
          />

          {isCardio ? (
            <CardioFields
              durationMinutes={durationMinutes}
              distanceKm={distanceKm}
              onDurationChange={setDurationMinutes}
              onDistanceChange={setDistanceKm}
            />
          ) : (
            <div className="record-panel element-container">
              <SetNumberFields item={load} onChange={(field, value) => setLoad((prev) => ({ ...prev, [field]: value }))} />
            </div>
          )}

          <MemoField id="edit-memo" value={memo} onChange={setMemo} placeholder="トレーニングの感想、補足内容など" />
          <RecordSubmitButton label="保存する" loading={loading} />
        </form>
      </div>
    </div>
  );
}
