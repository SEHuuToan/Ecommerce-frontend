import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, Loader2 } from 'lucide-react';
import { useSearchProducts } from '../../api/queries';
import { formatPrice, imageUrlOf } from '../../utils/format';
import useDebouncedValue from '../../hooks/useDebouncedValue';

export default function SearchModal({ open, onClose }) {
  const [term, setTerm] = useState('');
  const debounced = useDebouncedValue(term, 350);
  const { data, isFetching, isError } = useSearchProducts(debounced);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setTerm('');
  }, [open]);

  const results = Array.isArray(data) ? data : [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] bg-ink/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search motorcycles"
            className="container-x mt-24 max-w-2xl rounded-3xl bg-white p-5 shadow-lift sm:p-6"
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3">
              <Search size={20} className="text-ink/40" />
              <input
                autoFocus
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Search by model name…"
                className="flex-1 bg-transparent text-base outline-none placeholder:text-ink/40"
              />
              {isFetching && <Loader2 size={18} className="animate-spin text-ink/40" />}
              <button onClick={onClose} aria-label="Close search" className="text-ink/50 hover:text-ink">
                <X size={20} />
              </button>
            </div>

            <div className="scrollbar-hidden mt-4 max-h-[60vh] overflow-y-auto">
              {!debounced.trim() && <p className="px-2 py-6 text-center text-sm text-ink/50">Type a model name to find a bike.</p>}
              {debounced.trim() && isError && <p className="px-2 py-6 text-center text-sm text-crimson">Search is unavailable right now.</p>}
              {debounced.trim() && !isError && !isFetching && results.length === 0 && (
                <p className="px-2 py-6 text-center text-sm text-ink/50">No motorcycles match &ldquo;{debounced}&rdquo;.</p>
              )}
              {results.map((p) => (
                <Link
                  key={p._id}
                  to={`/products/${p._id}`}
                  onClick={onClose}
                  className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-paper"
                >
                  <img src={imageUrlOf(p)} alt="" className="h-16 w-20 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-bold">{p.name}</div>
                    <div className="text-sm text-ink/60">{formatPrice(p.price)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
