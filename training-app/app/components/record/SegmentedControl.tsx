import type { ReactNode } from 'react';

interface Props<K extends string> {
  label: string;
  options: { id: K; label: string; icon: ReactNode }[];
  selected: K;
  onSelect: (id: K) => void;
}

/** 丸い切り替えボタンの列。入りきらない幅では折り返さずに横スクロールする */
export default function SegmentedControl<K extends string>({ label, options, selected, onSelect }: Props<K>) {
  return (
    <div className="element-container" role="group" aria-label={label}>
      <div className="record-label">{label}</div>
      <div className="record-segments">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="record-segment"
            aria-pressed={selected === option.id}
            onClick={() => onSelect(option.id)}
          >
            {option.icon}
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
