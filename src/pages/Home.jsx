import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import heroBg from '../components/assets/banner/motor_banner.png';
import aboutImg from '../components/assets/other_img/aboutUs.png';
import { CATEGORIES } from '../data/categories';
import { useBlogs, useLatestProducts } from '../api/queries';
import ProductCard from '../components/product/ProductCard';
import { SkeletonGrid, EmptyState, ErrorState } from '../components/ui/States';
import SectionHeading from '../components/ui/SectionHeading';
import BlogCard from '../components/blog/BlogCard';

const VALUES = [
  { icon: Sparkles, title: 'Curated selection', text: 'Every model on the floor is chosen for character, quality and real riding value.', to: '/motor', cta: 'Browse the models' },
  { icon: ShieldCheck, title: 'Honest advice', text: 'Our team knows engineering, legal paperwork and the brands we stand behind.', to: '/blog', cta: 'Read the guides' },
  { icon: Wrench, title: 'After-sales care', text: 'Attentive service and dependable support long after you ride away.', to: '/contact', cta: 'Talk to our team' },
];

export default function Home() {
  const latest = useLatestProducts();
  const blogs = useBlogs();

  return (
    <>
      {/* HERO */}
      <section className="relative isolate -mt-[76px] flex min-h-[92vh] items-end overflow-hidden bg-ink text-white">
        <img src={heroBg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 to-transparent" />

        <div className="container-x pb-20 pt-40">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow !text-crimson-glow"
          >
            Showroom · Ho Chi Minh City
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-4xl text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl"
          >
            Find the machine that <span className="text-crimson-glow">matches your story.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Sport, naked, adventure and classic motorcycles — hand-picked, transparently priced and backed by people who actually ride.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link to="/motor" className="btn-primary">
              Explore the collection <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-ghost">Book a visit</Link>
          </motion.div>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="container-x relative z-10 mt-12 grid gap-4 md:grid-cols-3">
        {VALUES.map(({ icon: Icon, title, text, to, cta }) => (
          <Link
            key={title}
            to={to}
            className="group flex flex-col rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/[0.03] transition duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-ink/5 text-ink transition duration-300 group-hover:bg-ink group-hover:text-white">
              <Icon size={22} />
            </div>
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/60">{text}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
              {cta}
              <ArrowRight size={16} className="transition duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </section>

      {/* CATEGORY BENTO */}
      <section className="container-x mt-28">
        <SectionHeading eyebrow="Browse by style" title="Four families, one obsession" link={{ to: '/motor', label: 'View all' }} />
        <div className="mt-10 grid auto-rows-[260px] gap-4 md:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Link
              key={c.slug}
              to={`/${c.slug}`}
              className={`group relative overflow-hidden rounded-[28px] bg-ink ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              style={i === 0 ? { minHeight: 540 } : undefined}
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <h3 className={`font-extrabold ${i === 0 ? 'text-4xl' : 'text-2xl'}`}>{c.name}</h3>
                <p className="mt-2 max-w-sm text-sm text-white/70">{c.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-crimson-glow transition group-hover:gap-3">
                  Explore <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container-x mt-28">
        <SectionHeading eyebrow="Featured" title="Latest arrivals" link={{ to: '/motor', label: 'See everything' }} />
        <div className="mt-10">
          {latest.isLoading && <SkeletonGrid count={4} />}
          {latest.isError && <ErrorState onRetry={() => latest.refetch()} />}
          {latest.data && latest.data.length === 0 && <EmptyState title="No arrivals yet" message="Check back soon — new bikes land regularly." />}
          {latest.data && latest.data.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {latest.data.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
            </div>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section className="mt-28 bg-white py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img src={aboutImg} alt="Royal Motorcycle team" loading="lazy" className="aspect-[4/3] w-full rounded-[32px] object-cover shadow-lift" />
            <div className="absolute -bottom-6 -right-4 hidden rounded-3xl bg-ink p-6 text-white shadow-lift sm:block">
              <div className="text-sm text-white/60">Founded</div>
              <div className="font-display text-3xl font-extrabold">2024</div>
            </div>
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">Built on reputation, driven by passion.</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/65">
              <p>
                Founded in 2024 with a deep passion for motorcycle engineering and design, <strong className="text-ink">Royal Motorcycle</strong> was born to bring the best and most beautiful machines to our customers.
              </p>
              <p>
                Our showroom in the heart of Saigon displays hundreds of models — from scooters to large-displacement motorcycles — with a team that understands engineering, legal processes and attentive after-sales service.
              </p>
            </div>
            <Link to="/contact" className="btn-outline mt-8">Talk to our team</Link>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="container-x mt-28">
        <SectionHeading eyebrow="Journal" title="News & stories" link={{ to: '/blog', label: 'All articles' }} />
        <div className="mt-10">
          {blogs.isLoading && <SkeletonGrid count={3} className="grid-cols-1 md:grid-cols-3" />}
          {blogs.isError && <ErrorState onRetry={() => blogs.refetch()} />}
          {blogs.data && blogs.data.length === 0 && <EmptyState title="No articles yet" />}
          {blogs.data && blogs.data.length > 0 && (
            <div className="grid gap-6 md:grid-cols-3">
              {blogs.data.slice(0, 3).map((b) => <BlogCard key={b._id} blog={b} />)}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x mt-28 mb-8">
        <div className="relative overflow-hidden rounded-[32px] bg-ink px-8 py-16 text-white ring-1 ring-black/5 sm:px-16">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-crimson/25 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">Ready for your next ride?</h2>
            <p className="mt-4 text-white/70">Visit the showroom, test the feel, and let our team help you choose.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5">
                Book a visit <ArrowRight size={16} />
              </Link>
              <a href="tel:0377504378" className="btn-ghost">Call 0377 504 378</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
