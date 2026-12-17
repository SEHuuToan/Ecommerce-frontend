import { Link } from 'react-router-dom';
import { ArrowUpRight, Gauge, Palette } from 'lucide-react';
import { formatPrice, imageUrlOf } from '../../utils/format';
import { getCategoryName } from '../../data/categories';

export default function ProductCard({ product, index = 0 }) {
  const { _id: id, name, price, odo, color, model, category } = product;
  const img = imageUrlOf(product);
  return (
    <Link
      to={`/products/${id}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-3 shadow-card ring-1 ring-black/[0.03] transition duration-500 hover:-translate-y-1 hover:shadow-lift animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-paper">
        {img ? (
          <img
            src={img}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-ink/40">No image</div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink backdrop-blur">
          {getCategoryName(category)}
        </span>
        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ink text-white opacity-0 transition duration-300 group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-base font-bold leading-snug">{name}</h3>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/60">
          {model && <span>{model}</span>}
          {odo !== undefined && odo !== '' && (
            <span className="inline-flex items-center gap-1">
              <Gauge size={13} /> {odo} km
            </span>
          )}
          {color && (
            <span className="inline-flex items-center gap-1">
              <Palette size={13} /> {color}
            </span>
          )}
        </div>
        <div className="mt-auto flex items-end justify-between pt-2">
          <span className="font-display text-xl font-extrabold">{formatPrice(price)}</span>
          <span className="text-xs font-semibold text-crimson opacity-0 transition group-hover:opacity-100">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}
