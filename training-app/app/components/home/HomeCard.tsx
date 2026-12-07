import type { ReactNode } from 'react';
import Icon, { type IconName } from '../Icon';
import { COLORS } from '../../constants/colors';

interface Props {
  title: string;
  icon: IconName;
  /** アイコンと、その丸い背景の色 */
  color?: string;
  /** 見出しの右端に置く操作 */
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** ホーム画面に並べる白いカード（見出し・丸いアイコン・中身） */
export default function HomeCard({ title, icon, color = COLORS.primary, action, className = '', children }: Props) {
  return (
    <section className={`home-card ${className}`}>
      <div className="home-card-head">
        <span className="home-card-icon" style={{ background: `color-mix(in srgb, ${color} 15%, transparent)` }}>
          <Icon name={icon} size="1.1rem" color={color} style={{ marginRight: 0 }} />
        </span>
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
