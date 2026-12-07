'use client'

import { useState } from 'react';
import Icon, { type IconName } from '../Icon';
import RecordHeader from './RecordHeader';
import RecordDateCard from './RecordDateCard';
import SegmentedControl from './SegmentedControl';
import TrainingPanel, { type EntryMode, type SetMode } from './TrainingPanel';
import ProteinForm from './ProteinForm';
import BodyWeightForm from './BodyWeightForm';
import { toDateStr } from '../../lib/goalsProgress';
import type { CustomExercise, TrainingRecord, AlertMessage, FoodIntake, BodyWeight } from '../../types';

interface Props {
  customExercises: string[];
  customExercisesWithCategory: CustomExercise[];
  allExercisesFlat: string[];
  loading: boolean;
  onSave: (records: TrainingRecord[]) => Promise<boolean>;
  onSaveExercise: (name: string, category: string) => Promise<void>;
  showMessage: (msg: AlertMessage) => void;
  onBack: () => void;
  records: TrainingRecord[];
  foodIntakes: FoodIntake[];
  foodLoading: boolean;
  onSaveFood: (date: string, foodKey: string, quantity: number) => Promise<boolean>;
  onDeleteFood: (id: number) => void;
  bodyWeights: BodyWeight[];
  bodyWeightLoading: boolean;
  onSaveBodyWeight: (date: string, weightKg: number) => Promise<boolean>;
  onDeleteBodyWeight: (id: number) => void;
}

type RecordKind = 'training' | 'protein' | 'bodyWeight';

// 記録の種類ごとのアイコンと、日付カードに出す呼びかけの対象
const RECORD_KINDS: Record<RecordKind, { label: string; icon: IconName; subject: string }> = {
  training: { label: '筋トレ記録', icon: 'dumbbell', subject: 'トレーニング' },
  protein: { label: 'たんぱく質', icon: 'shaker', subject: 'たんぱく質' },
  bodyWeight: { label: '体重', icon: 'scale', subject: '体重' },
};

const KIND_OPTIONS = (Object.keys(RECORD_KINDS) as RecordKind[]).map((id) => ({
  id,
  label: RECORD_KINDS[id].label,
  icon: <Icon name={RECORD_KINDS[id].icon} color="currentColor" style={{ marginRight: 0 }} />,
}));

/** 記録追加タブ：日付と記録の種類（筋トレ・たんぱく質・体重）を選び、それぞれのフォームで記録する */
export default function RecordTab(props: Props) {
  const { records, bodyWeights, onBack } = props;
  // 日付はローカル時刻の今日にする（UTC だと朝9時前に前日になるため）。3種類のフォームで共通に使う
  const [date, setDate] = useState(() => toDateStr(new Date()));
  const [kind, setKind] = useState<RecordKind>('training');
  const [entryMode, setEntryMode] = useState<EntryMode>('single');
  const [setMode, setSetMode] = useState<SetMode>('apply');
  // 値を変えるとフォームが作り直され、入力内容が初期値に戻る
  const [formKey, setFormKey] = useState(0);

  const { icon, subject } = RECORD_KINDS[kind];
  const dayLabel = date === toDateStr(new Date()) ? '今日' : 'この日';

  const handleClear = () => {
    if (!window.confirm('入力中の内容をクリアしますか？（保存済みの記録は消えません）')) return;
    setDate(toDateStr(new Date()));
    setFormKey((prev) => prev + 1);
  };

  return (
    <div className="record-screen">
      <RecordHeader title="記録の追加" backLabel="ホームへ戻る" onBack={onBack} trashLabel="入力をクリア" onTrash={handleClear} />
      <RecordDateCard date={date} onChange={setDate} icon={icon} message={`${dayLabel}の${subject}を記録しましょう！`} />
      <SegmentedControl label="記録の種類" options={KIND_OPTIONS} selected={kind} onSelect={setKind} />

      {kind === 'training' && (
        <TrainingPanel
          key={formKey}
          date={date}
          entryMode={entryMode}
          setMode={setMode}
          onEntryModeChange={setEntryMode}
          onSetModeChange={setSetMode}
          customExercises={props.customExercises}
          customExercisesWithCategory={props.customExercisesWithCategory}
          allExercisesFlat={props.allExercisesFlat}
          loading={props.loading}
          onSave={props.onSave}
          onSaveExercise={props.onSaveExercise}
          showMessage={props.showMessage}
        />
      )}

      {kind === 'protein' && (
        <ProteinForm
          key={formKey}
          date={date}
          records={records}
          bodyWeights={bodyWeights}
          foodIntakes={props.foodIntakes}
          loading={props.foodLoading}
          onSave={props.onSaveFood}
          onDelete={props.onDeleteFood}
        />
      )}

      {kind === 'bodyWeight' && (
        <BodyWeightForm
          key={formKey}
          date={date}
          bodyWeights={bodyWeights}
          loading={props.bodyWeightLoading}
          onSave={props.onSaveBodyWeight}
          onDelete={props.onDeleteBodyWeight}
        />
      )}
    </div>
  );
}
