'use client'

import { List } from 'lucide-react';
import Icon from '../Icon';
import SegmentedControl from './SegmentedControl';
import SingleRecordForm from './SingleRecordForm';
import ApplySetForm from './ApplySetForm';
import CreateSetForm from './CreateSetForm';
import { useSetTemplates } from '../../hooks/useSetTemplates';
import type { CustomExercise, TrainingRecord, AlertMessage } from '../../types';

export type EntryMode = 'single' | 'set';
export type SetMode = 'apply' | 'create';

interface Props {
  date: string;
  entryMode: EntryMode;
  setMode: SetMode;
  onEntryModeChange: (mode: EntryMode) => void;
  onSetModeChange: (mode: SetMode) => void;
  customExercises: string[];
  customExercisesWithCategory: CustomExercise[];
  allExercisesFlat: string[];
  loading: boolean;
  onSave: (records: TrainingRecord[]) => Promise<boolean>;
  onSaveExercise: (name: string, category: string) => Promise<void>;
  showMessage: (msg: AlertMessage) => void;
}

const ENTRY_MODES = [
  { id: 'single' as const, label: '単体登録', icon: <Icon name="dumbbell" color="currentColor" style={{ marginRight: 0 }} /> },
  { id: 'set' as const, label: 'セット登録', icon: <List size={18} /> },
];

const SET_MODES = [
  { id: 'apply' as const, label: 'セット一括記録', icon: <Icon name="lifter" color="currentColor" style={{ marginRight: 0 }} /> },
  { id: 'create' as const, label: '新規セット作成', icon: <Icon name="pencil" color="currentColor" style={{ marginRight: 0 }} /> },
];

/** 記録追加「筋トレ記録」：単体登録と、保存済みセットを使うセット登録を切り替える */
export default function TrainingPanel({
  date,
  entryMode,
  setMode,
  onEntryModeChange,
  onSetModeChange,
  customExercises,
  customExercisesWithCategory,
  allExercisesFlat,
  loading,
  onSave,
  onSaveExercise,
  showMessage,
}: Props) {
  const templates = useSetTemplates(showMessage);

  return (
    <>
      <SegmentedControl label="登録方法" options={ENTRY_MODES} selected={entryMode} onSelect={onEntryModeChange} />

      {entryMode === 'single' && (
        <SingleRecordForm
          date={date}
          customExercises={customExercises}
          customExercisesWithCategory={customExercisesWithCategory}
          loading={loading}
          onSave={onSave}
          onSaveExercise={onSaveExercise}
          showMessage={showMessage}
        />
      )}

      {entryMode === 'set' && (
        <>
          <SegmentedControl label="セットの操作" options={SET_MODES} selected={setMode} onSelect={onSetModeChange} />

          {setMode === 'apply' && (
            <ApplySetForm
              date={date}
              setTemplates={templates.setTemplates}
              selectedTemplateId={templates.selectedTemplateId}
              setItemsDraft={templates.setItemsDraft}
              loading={loading}
              onTemplateSelect={templates.handleTemplateSelect}
              onDraftChange={templates.setSetItemsDraft}
              onSave={onSave}
              showMessage={showMessage}
            />
          )}

          {setMode === 'create' && (
            <CreateSetForm
              newTemplateName={templates.newTemplateName}
              newTemplateItems={templates.newTemplateItems}
              allExercisesFlat={allExercisesFlat}
              onNameChange={templates.setNewTemplateName}
              onItemsChange={templates.setNewTemplateItems}
              onAddRow={templates.addSetTemplateRow}
              onRemoveRow={templates.removeSetTemplateRow}
              onSave={templates.saveSetTemplate}
            />
          )}
        </>
      )}
    </>
  );
}
