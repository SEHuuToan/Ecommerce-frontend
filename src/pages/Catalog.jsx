import { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAllProducts } from '../api/queries';
import { CATEGORIES, ALL_CATEGORY, getCategory } from '../data/categories';
import ProductCard from '../components/product/ProductCard';
import Pagination from '../components/ui/Pagination';
import { SkeletonGrid, EmptyState, ErrorState } from '../components/ui/States';

const PER_PAGE = 12;
const SORTS = {
  newest: { label: 'Newest', cmp: (a, b) => new Date(b.date) - new Date(a.date) },
  'price-asc': { label: 'Price: low to high', cmp: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', cmp: (a, b) => b.price - a.price },
};

export default function Catalog({ category }) {
  const meta = getCategory(category) ?? ALL_CATEGORY;
  const isAll = category === ALL_CATEGORY.slug;
  const { data, isLoading, isError, refetch } = useAllProducts();
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  useEffect(() => setPage(1), [category, sort]);

  const items = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    const filtered = isAll ? list : list.filter((p) => p.category === category);
    return [...filtered].sort(SORTS[sort].cmp);
  }, [data, category, isAll, sort]);

  const totalPages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const visible = items.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[46vh] items-end overflow-hidden bg-ink pt-32 text-white">
        <img src={meta.banner} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="container-x pb-14">
          <nav className="flex items-center gap-2 text-xs text-white/60" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <span className="text-white">{meta.name}</span>
          </nav>
          <h1 className="mt-4 text-5xl font-extrabold sm:text-6xl">{meta.name}</h1>
          {/* Reserve two lines so the title stays put whether the tagline wraps or not */}
          <p className="mt-4 min-h-[3.5rem] max-w-3xl text-base leading-7 text-white/70 sm:text-lg">{meta.tagline}</p>
        </div>
      </section>

      <section className="container-x py-14">
        {/* FILTER PILLS + SORT */}
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <FilterPill to="/motor" active={isAll} label="All" />
            {CATEGORIES.map((c) => (
              <FilterPill key={c.slug} to={`/${c.slug}`} active={category === c.slug} label={c.name} />
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <label htmlFor="sort" className="text-ink/50">Sort</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-ink/10 bg-white px-4 py-2 font-medium outline-none focus:border-crimson"
            >
              {Object.entries(SORTS).map(([key, s]) => (
                <option key={key} value={key}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        {!isLoading && !isError && (
          <p className="mt-6 text-sm text-ink/50">
            {items.length} {items.length === 1 ? 'motorcycle' : 'motorcycles'}
          </p>
        )}

        <div className="mt-6">
          {isLoading && <SkeletonGrid count={8} />}
          {isError && <ErrorState onRetry={() => refetch()} />}
          {!isLoading && !isError && items.length === 0 && (
            <EmptyState title="No models in this category yet" message="New arrivals are added regularly. Try another category or check back soon." />
          )}
          {!isLoading && !isError && visible.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
            </div>
          )}
        </div>

        <Pagination page={current} total={totalPages} onChange={setPage} />
      </section>
    </>
  );
}

function FilterPill({ to, active, label }) {
  return (
    <Link
      to={to}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        active ? 'bg-ink text-white shadow-lg shadow-ink/20' : 'bg-white text-ink/70 ring-1 ring-black/5 hover:text-ink'
      }`}
    >
      {label}
    </Link>
  );
}
