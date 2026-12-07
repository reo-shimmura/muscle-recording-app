import { LogOut, Plus } from 'lucide-react';
import Icon from '../Icon';

interface Props {
  onAddRecord: () => void;
  onLogout: () => void;
}

/** ホーム画面の上部：アプリ名と、ログアウト・記録追加のボタン */
export default function HomeHeader({ onAddRecord, onLogout }: Props) {
  return (
    <div className="home-header">
      <span className="home-header-mark">
        <Icon name="lifter" size="1.75rem" color="#fff" style={{ marginRight: 0 }} />
      </span>
      <div className="home-header-text">
        <h1>筋トレ記録・管理アプリ</h1>
      </div>
      <button type="button" className="home-icon-button" aria-label="ログアウト" title="ログアウト" onClick={onLogout}>
        <LogOut size={20} />
      </button>
      <button type="button" className="home-icon-button" aria-label="記録を追加" title="記録を追加" onClick={onAddRecord}>
        <Plus size={22} />
      </button>
    </div>
  );
}
