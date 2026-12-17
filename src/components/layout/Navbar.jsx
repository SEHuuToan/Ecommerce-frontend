import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X, ChevronDown } from 'lucide-react';
import logoInk from '../assets/logo/logo-ink.png';
import logoWhite from '../assets/logo/logo-white.png';
import { CATEGORIES } from '../../data/categories';
import SearchModal from './SearchModal';

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/motor', label: 'Models', dropdown: true },
  { to: '/blog', label: 'News' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Transparent only over the dark home hero; solid everywhere else
  const solid = scrolled || !isHome || open;
  const textColor = solid ? 'text-ink' : 'text-white';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'border-b border-black/5 bg-white/85 py-3 shadow-sm backdrop-blur-xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3" aria-label="Royal Motorcycle home">
            <img src={solid ? logoInk : logoWhite} alt="" className="h-9 w-auto max-w-[44px] object-contain" />
            <span className={`flex flex-col leading-none ${textColor}`}>
              <span className="font-display text-[17px] font-bold tracking-tight">Royal</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.32em] text-crimson">Motorcycle</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) =>
              item.dropdown ? (
                <div key={item.to} className="group relative">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition hover:bg-black/5 ${textColor} ${
                        isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                      }`
                    }
                  >
                    {item.label}
                    <ChevronDown size={14} className="transition group-hover:rotate-180" />
                  </NavLink>
                  <div className="invisible absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="grid grid-cols-2 gap-1 rounded-3xl bg-white p-3 shadow-lift ring-1 ring-black/5">
                      {CATEGORIES.map((c) => (
                        <Link
                          key={c.slug}
                          to={`/${c.slug}`}
                          className="group/item flex items-center gap-3 rounded-2xl p-3 transition hover:bg-paper"
                        >
                          <img src={c.image} alt="" className="h-12 w-16 rounded-xl object-cover" loading="lazy" />
                          <div>
                            <div className="text-sm font-bold text-ink">{c.name}</div>
                            <div className="text-xs text-ink/50">View models</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-medium transition hover:bg-black/5 ${textColor} ${
                      isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className={`grid h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 ${textColor}`}
              aria-label="Search motorcycles"
            >
              <Search size={20} />
            </button>
            <Link to="/contact" className="btn-primary hidden !py-2.5 md:inline-flex">
              Book a visit
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className={`grid h-10 w-10 place-items-center rounded-full transition hover:bg-black/5 lg:hidden ${textColor}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white pt-24 lg:hidden"
          >
            <motion.nav
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="container-x flex flex-col gap-1"
            >
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className="border-b border-ink/5 py-4 font-display text-3xl font-extrabold"
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {CATEGORIES.map((c) => (
                  <Link key={c.slug} to={`/${c.slug}`} className="rounded-2xl bg-paper p-4 text-sm font-semibold">
                    {c.name}
                  </Link>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
