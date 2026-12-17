import { useState, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Phone, MessageCircle, Gauge, Palette, Tag, Factory, Cog, Check, ChevronRight, History } from 'lucide-react';
import { useAllProducts, useProduct } from '../api/queries';
import { getCategoryName } from '../data/categories';
import { formatPrice, imageUrlOf, splitOptions } from '../utils/format';
import { recordView, useRecentlyViewed } from '../hooks/useRecentlyViewed';
import ProductCard from '../components/product/ProductCard';
import { SkeletonGrid, ErrorState } from '../components/ui/States';

export default function ProductDetail() {
  const { id } = useParams();
  const { data: product, isLoading, isError, error, refetch } = useProduct(id);

  if (isLoading) return <DetailSkeleton />;
  if (isError) {
    const notFound = error?.response?.status === 404;
    return (
      <div className="container-x py-40">
        <ErrorState
          message={notFound ? 'This motorcycle is no longer available.' : 'Could not load this motorcycle. Please try again.'}
          onRetry={notFound ? undefined : () => refetch()}
        />
      </div>
    );
  }
  if (!product) return null;

  return <ProductContent product={product} />;
}

function ProductContent({ product }) {
  const { _id: id, name, price, odo, color, model, brand, category, description, option, image = [] } = product;
  const [active, setActive] = useState(0);
  const options = splitOptions(option);

  useEffect(() => setActive(0), [id]);
  useEffect(() => recordView(product), [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const gallery = image.map((i) => i.url).filter(Boolean);
  const current = gallery[active];

  const specs = [
    { icon: Tag, label: 'Brand', value: brand },
    { icon: Cog, label: 'Model', value: model },
    { icon: Gauge, label: 'Odometer', value: odo ? `${odo} km` : '' },
    { icon: Palette, label: 'Color', value: color },
    { icon: Factory, label: 'Category', value: getCategoryName(category) },
  ].filter((s) => s.value);

  return (
    <>
      <div className="container-x pt-32">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-ink/50" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-ink">Home</Link>
          <ChevronRight size={12} />
          <Link to="/motor" className="hover:text-ink">Models</Link>
          <ChevronRight size={12} />
          <Link to={`/${category}`} className="hover:text-ink">{getCategoryName(category)}</Link>
          <ChevronRight size={12} />
          <span className="text-ink">{name}</span>
        </nav>
      </div>

      <section className="container-x mt-8 grid gap-10 lg:grid-cols-12">
        {/* GALLERY */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-black/5">
            {current ? (
              <img key={current} src={current} alt={name} className="h-full w-full object-cover animate-fade-up" />
            ) : (
              <div className="grid h-full place-items-center text-ink/40">No image</div>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-5 gap-3">
              {gallery.map((src, i) => (
                <button
                  key={src + i}
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`aspect-[4/3] overflow-hidden rounded-2xl ring-2 transition ${
                    i === active ? 'ring-crimson' : 'ring-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* INFO */}
        <div className="lg:col-span-5">
          <div className="sticky top-28">
            <span className="eyebrow">{getCategoryName(category)}</span>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">{name}</h1>
            <div className="mt-6 flex items-end gap-3">
              <span className="font-display text-5xl font-extrabold">{formatPrice(price)}</span>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-3">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl bg-white p-4 ring-1 ring-black/5">
                  <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink/45">
                    <Icon size={14} /> {label}
                  </dt>
                  <dd className="mt-1.5 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>

            {options.length > 0 && (
              <div className="mt-8">
                <h2 className="text-sm font-bold uppercase tracking-wider text-ink/50">Options & features</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {options.map((o) => (
                    <li key={o} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-black/5">
                      <Check size={14} className="text-crimson" /> {o}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="tel:0377504378" className="btn-primary flex-1"><Phone size={18} /> Call to order</a>
              <a href="https://zalo.me/0377504378" target="_blank" rel="noreferrer" className="btn-outline flex-1">
                <MessageCircle size={18} /> Chat on Zalo
              </a>
            </div>
            <p className="mt-4 text-xs text-ink/50">Test rides and financing options available at the showroom.</p>
          </div>
        </div>
      </section>

      {description && (
        <section className="container-x mt-24">
          <div className="grid gap-10 rounded-[32px] bg-white p-8 shadow-card ring-1 ring-black/5 sm:p-12 lg:grid-cols-3">
            <div>
              <p className="eyebrow">About this bike</p>
              <h2 className="mt-2 text-3xl font-extrabold">Description</h2>
            </div>
            <p className="whitespace-pre-line text-base leading-relaxed text-ink/70 lg:col-span-2">{description}</p>
          </div>
        </section>
      )}

      <RecentlyViewed currentId={id} />
      <RelatedProducts category={category} currentId={id} />
    </>
  );
}

// Shown only after the visitor has opened at least one other motorcycle this session
function RecentlyViewed({ currentId }) {
  const viewed = useRecentlyViewed().filter((p) => p._id !== currentId);
  if (viewed.length === 0) return null;
  return (
    <section className="container-x mt-24" aria-label="Recently viewed motorcycles">
      <div className="flex items-center gap-3">
        <History size={18} className="text-crimson" />
        <h2 className="text-2xl font-extrabold">Recently viewed</h2>
      </div>
      <ul className="scrollbar-hidden mt-6 flex gap-4 overflow-x-auto pb-2">
        {viewed.map((p) => (
          <li key={p._id} className="w-56 shrink-0">
            <Link
              to={`/products/${p._id}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white p-2.5 shadow-card ring-1 ring-black/[0.03] transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-paper">
                {imageUrlOf(p) && (
                  <img src={imageUrlOf(p)} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                )}
              </div>
              <div className="px-1.5 pb-1 pt-3">
                <p className="line-clamp-1 text-sm font-bold">{p.name}</p>
                <p className="mt-0.5 font-display text-base font-extrabold">{formatPrice(p.price)}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RelatedProducts({ category, currentId }) {
  const { data, isLoading } = useAllProducts();
  const related = useMemo(
    () => (Array.isArray(data) ? data.filter((p) => p.category === category && p._id !== currentId).slice(0, 4) : []),
    [data, category, currentId],
  );
  if (isLoading) return <section className="container-x mt-24"><SkeletonGrid count={4} /></section>;
  if (related.length === 0) return null;
  return (
    <section className="container-x mt-28 mb-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">You may also like</p>
          <h2 className="mt-2 text-3xl font-extrabold">More {getCategoryName(category)}</h2>
        </div>
        <Link to={`/${category}`} className="text-sm font-semibold hover:text-crimson">View all →</Link>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
      </div>
    </section>
  );
}

function DetailSkeleton() {
  return (
    <div className="container-x grid gap-10 pt-40 lg:grid-cols-12">
      <div className="skeleton aspect-[4/3] lg:col-span-7" />
      <div className="space-y-4 lg:col-span-5">
        <div className="skeleton h-4 w-24" />
        <div className="skeleton h-12 w-3/4" />
        <div className="skeleton h-10 w-1/3" />
        <div className="skeleton h-28 w-full" />
      </div>
    </div>
  );
}
