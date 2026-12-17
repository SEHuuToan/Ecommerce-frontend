import { useEffect, useState } from 'react';
import { useBlogs } from '../api/queries';
import BlogCard from '../components/blog/BlogCard';
import Pagination from '../components/ui/Pagination';
import { SkeletonGrid, EmptyState, ErrorState } from '../components/ui/States';

const PER_PAGE = 6;

export default function Blog() {
  const { data, isLoading, isError, refetch } = useBlogs();
  const [page, setPage] = useState(1);
  const blogs = Array.isArray(data) ? data : [];
  const totalPages = Math.max(1, Math.ceil(blogs.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const visible = blogs.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  useEffect(() => setPage(1), [blogs.length]);

  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-40 pb-24 text-white">
        <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-crimson/30 blur-3xl" />
        <div className="container-x relative">
          <p className="eyebrow !text-crimson-glow">Journal</p>
          <h1 className="mt-4 text-5xl font-extrabold sm:text-6xl">News & stories</h1>
          <p className="mt-4 max-w-xl text-white/70">Guides, reviews and news from the showroom floor and the open road.</p>
        </div>
      </section>

      <section className="container-x mt-12 pb-10">
        {isLoading && <SkeletonGrid count={6} className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" />}
        {isError && <ErrorState onRetry={() => refetch()} />}
        {!isLoading && !isError && blogs.length === 0 && <EmptyState title="No articles yet" />}
        {!isLoading && !isError && visible.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((b) => <BlogCard key={b._id} blog={b} />)}
          </div>
        )}
        <Pagination page={current} total={totalPages} onChange={setPage} />
      </section>
    </>
  );
}
