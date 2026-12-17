import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useBlog } from '../api/queries';
import { formatDate } from '../utils/format';
import { SkeletonGrid, ErrorState } from '../components/ui/States';

export default function BlogDetail() {
  const { id } = useParams();
  const { data: blog, isLoading, isError, refetch } = useBlog(id);

  if (isLoading) {
    return <div className="container-x pt-40"><SkeletonGrid count={1} className="grid-cols-1" /></div>;
  }
  if (isError) {
    return <div className="container-x py-40"><ErrorState message="This article could not be loaded." onRetry={() => refetch()} /></div>;
  }
  if (!blog) return null;

  const images = (blog.image || []).map((i) => i.url).filter(Boolean);
  const hero = images[0];
  const inline = images.slice(1);
  const paragraphs = [blog.body1, blog.body2, blog.body3].filter(Boolean);

  return (
    <article>
      <header className="relative overflow-hidden bg-ink pt-40 pb-20 text-white">
        {hero && <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />}
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
        <div className="container-x relative max-w-4xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowLeft size={16} /> All articles
          </Link>
          {blog.date && <p className="eyebrow mt-8 !text-crimson-glow">{formatDate(blog.date)}</p>}
          <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">{blog.title}</h1>
          {blog.header && <p className="mt-6 text-lg leading-relaxed text-white/75">{blog.header}</p>}
        </div>
      </header>

      <div className="container-x mx-auto max-w-3xl py-16">
        <div className="space-y-8 text-lg leading-[1.8] text-ink/80">
          {paragraphs.map((p, i) => (
            <div key={i}>
              <p>{p}</p>
              {inline[i] && (
                <img src={inline[i]} alt="" loading="lazy" className="mt-8 w-full rounded-3xl object-cover shadow-card" />
              )}
            </div>
          ))}
        </div>
        {blog.footer && (
          <footer className="mt-14 border-t border-ink/10 pt-8 text-sm text-ink/55">{blog.footer}</footer>
        )}
      </div>
    </article>
  );
}
