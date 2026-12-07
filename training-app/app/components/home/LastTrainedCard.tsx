'use client'

import { useMemo } from 'react';
import { ChevronRight, Clock } from 'lucide-react';
import BodyMap from './BodyMap';
import Icon from '../Icon';
import { calcLastTrainedByCategory, latestCreatedAt } from '../../lib/analysis/lastTrained';
import { toDateStr } from '../../lib/goalsProgress';
import { formatRecordDate } from '../../lib/recordDate';
import { DEFAULT_EXERCISES } from '../../constants/exercises';
import type { TrainingRecord } from '../../types';

interface Props {
  records: TrainingRecord[];
  categoryMap: Record<string, string>;
  onShowAll: () => void;
}

// この日数以上空いた部位を強調する
const ALERT_DAYS = 7;

const CATEGORIES = Object.keys(DEFAULT_EXERCISES);

/** ホーム画面：部位ごとに最後に鍛えた日を人体図で表示し、しばらくやっていない部位を知らせる */
export default function LastTrainedCard({ records, categoryMap, onShowAll }: Props) {
  const today = toDateStr(new Date());
  const items = useMemo(
    () => calcLastTrainedByCategory(records, categoryMap, CATEGORIES, today),
    [records, categoryMap, today]
  );
  const updatedAt = useMemo(() => latestCreatedAt(records), [records]);

  return (
    <section className="home-card home-last">
      <div className="home-last-head">
        <Icon name="calendar" size="2rem" color="#fff" style={{ marginRight: 0 }} />
        <div>
          <h2>最終記録日</h2>
          <p>各部位の最後に記録した日付です</p>
        </div>
        <button type="button" onClick={onShowAll}>
          すべて見る<ChevronRight size={16} />
        </button>
      </div>

      <div className="home-last-body">
        <BodyMap items={items} alertDays={ALERT_DAYS} />
        <p className="home-note">色が濃い部位ほど最近の記録です。{ALERT_DAYS}日以上空いた部位は日付がオレンジになります。</p>
        <div className="home-last-updated">
          <Clock size={18} />
          最終更新：{updatedAt ? formatDateTime(updatedAt) : 'まだ記録がありません'}
        </div>
      </div>
    </section>
  );
}

/** 'YYYY-MM-DD HH:MM:SS' → '12/04 (金) 17:20' */
function formatDateTime(value: string): string {
  const { monthDay, weekday } = formatRecordDate(value.slice(0, 10));
  return `${monthDay} (${weekday}) ${value.slice(11, 16)}`;
}
