import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { formatDate } from '../../utils/format';

export default function BlogCard({ blog }) {
  const img = blog.image?.[0]?.url;
  return (
    <Link
      to={`/blog/${blog._id}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/[0.03] transition duration-500 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="aspect-[16/10] overflow-hidden bg-paper">
        {img && (
          <img src={img} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {blog.date && <span className="text-xs font-semibold uppercase tracking-wider text-crimson">{formatDate(blog.date)}</span>}
        <h3 className="mt-2 line-clamp-2 text-xl font-bold leading-snug">{blog.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink/60">{blog.header}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold">
          Read article <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
