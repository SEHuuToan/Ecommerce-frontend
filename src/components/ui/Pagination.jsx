import { ChevronLeft, ChevronRight } from 'lucide-react';

// Build a compact page list: 1 … 4 5 6 … 12
const range = (current, total) => {
  const pages = new Set([1, total, current, current - 1, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('…');
    out.push(p);
  });
  return out;
};

export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  const go = (p) => {
    onChange(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const btn =
    'grid h-10 min-w-10 place-items-center rounded-full px-3 text-sm font-semibold transition disabled:opacity-30';
  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
      <button className={`${btn} hover:bg-ink/5`} disabled={page === 1} onClick={() => go(page - 1)} aria-label="Previous page">
        <ChevronLeft size={18} />
      </button>
      {range(page, total).map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} className="px-2 text-ink/40">…</span>
        ) : (
          <button
            key={p}
            onClick={() => go(p)}
            aria-current={p === page ? 'page' : undefined}
            className={`${btn} ${p === page ? 'bg-ink text-white' : 'text-ink/70 hover:bg-ink/5'}`}
          >
            {p}
          </button>
        ),
      )}
      <button className={`${btn} hover:bg-ink/5`} disabled={page === total} onClick={() => go(page + 1)} aria-label="Next page">
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
