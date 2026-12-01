import * as React from 'react';

/** Horizontally scrollable category chips (sticky under the header on the menu page). */
export function CategoryFilterList({ categories, active, onChange, counts = {} }) {
  const all = ['All', ...categories];
  return (
    <div className="chip-rail" role="tablist" aria-label="Categories">
      {all.map((c) => (
        <button
          key={c}
          type="button"
          role="tab"
          aria-selected={active === c}
          className={`chip ${active === c ? 'active' : ''}`}
          onClick={() => onChange(c)}
        >
          {c}
          {counts[c] != null && <span className="chip-count">{counts[c]}</span>}
        </button>
      ))}
    </div>
  );
}
