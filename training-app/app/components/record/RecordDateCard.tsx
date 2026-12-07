import type { MouseEvent } from 'react';
import Icon, { type IconName } from '../Icon';
import { formatRecordDate } from '../../lib/recordDate';

interface Props {
  date: string;
  onChange: (date: string) => void;
  icon: IconName;
  message: string;
}

/** カードのどこを押しても日付の選択を開く（未対応のブラウザでは通常の日付入力として動く） */
function openPicker(e: MouseEvent<HTMLInputElement>) {
  try {
    e.currentTarget.showPicker();
  } catch {
    // showPicker が使えない環境では、入力欄へのフォーカスだけで操作できる
  }
}

/** 記録する日付のカード。見た目の上に透明な日付入力を重ね、タップで日付を変えられるようにする */
export default function RecordDateCard({ date, onChange, icon, message }: Props) {
  const { monthDay, weekday } = formatRecordDate(date);

  return (
    <div className="record-date-card">
      <Icon name={icon} size="2.75rem" style={{ marginRight: 0 }} />
      <div className="record-date-text">
        <div className="record-date-value">
          {monthDay} <small>({weekday})</small>
        </div>
        <div className="record-date-message">{message}</div>
      </div>
      <span className="record-date-figure">
        <Icon name="lifter" size="100%" style={{ marginRight: 0 }} />
      </span>
      <input
        type="date"
        aria-label="日付"
        value={date}
        onClick={openPicker}
        // 日付を消した場合は無視し、直前の日付を保つ
        onChange={(e) => e.target.value && onChange(e.target.value)}
        required
      />
    </div>
  );
}
