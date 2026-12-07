import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import Icon, { type IconName } from '../Icon';

interface Props {
  title: string;
  /** 見出しの下の短い説明 */
  lead: string;
  icon: IconName;
  iconColor?: string;
  /** 「すべて見る」を押したときの移動 */
  onShowAll: () => void;
  children: ReactNode;
}

/** ホーム画面の、色付きの見出しと「すべて見る」が付いたカード */
export default function HomeBandCard({ title, lead, icon, iconColor = '#fff', onShowAll, children }: Props) {
  return (
    <section className="home-card home-band">
      <div className="home-band-head">
        <Icon name={icon} size="2rem" color={iconColor} style={{ marginRight: 0 }} />
        <div>
          <h2>{title}</h2>
          <p>{lead}</p>
        </div>
        <button type="button" aria-label={`${title}をすべて見る`} onClick={onShowAll}>
          すべて見る<ChevronRight size={16} />
        </button>
      </div>
      <div className="home-band-body">{children}</div>
    </section>
  );
}
