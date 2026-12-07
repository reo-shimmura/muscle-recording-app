import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { groupRecordsByExercise } from '../../lib/groupRecords';
import { formatRecordDetail } from '../../lib/recordFormat';
import type { TrainingRecord } from '../../types';
import Icon from '../Icon';

interface Props {
  /** 表示する日。null なら閉じる */
  date: string | null;
  records: TrainingRecord[];
  onClose: () => void;
}

/** ヒートマップで選んだ日のトレーニング内容を、種目ごとにまとめて表示する */
export default function DayRecordsDialog({ date, records, onClose }: Props) {
  const groups = groupRecordsByExercise(records.filter((r) => r.date === date));

  return (
    <Dialog open={date !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle><Icon name="training-log" />{date} のトレーニング内容</DialogTitle>
        </DialogHeader>
        <div>
          {groups.map((group) => (
            <Card key={group.exercise} className="mb-3 border-l-4 border-l-primary">
              <CardContent>
                <div className="record-item-title">{group.exercise}</div>
                {group.records.map((r) => (
                  <div key={r.id} className="record-item-meta">{formatRecordDetail(r)}</div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
