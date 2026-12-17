import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import logoWhite from '../assets/logo/logo-white.png';
import { CATEGORIES } from '../../data/categories';

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoWhite} alt="" className="h-10 w-auto max-w-[48px] object-contain" />
            <span className="flex flex-col leading-none text-white">
              <span className="font-display text-[17px] font-bold tracking-tight">Royal</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.32em] text-crimson">Motorcycle</span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            Curated motorcycles, honest advice and after-sales care — built on reputation.
          </p>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white/50">Models</h4>
          <ul className="space-y-3 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/${c.slug}`} className="text-white/80 transition hover:text-white">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white/50">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/motor" className="text-white/80 hover:text-white">All models</Link></li>
            <li><Link to="/blog" className="text-white/80 hover:text-white">News & stories</Link></li>
            <li><Link to="/contact" className="text-white/80 hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white/50">Visit us</h4>
          <ul className="space-y-4 text-sm text-white/80">
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-crimson" />123 Truong Chinh, Dong Hung Thuan, District 12, Ho Chi Minh City</li>
            <li className="flex gap-3"><Phone size={18} className="shrink-0 text-crimson" /><a href="tel:0377504378" className="hover:text-white">0377 504 378</a></li>
            <li className="flex gap-3"><Mail size={18} className="shrink-0 text-crimson" /><a href="mailto:royalmotocyclevietnam@gmail.com" className="hover:text-white">royalmotocyclevietnam@gmail.com</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Royal Motorcycle. All rights reserved.</span>
          <span>
            Designed &amp; built by{' '}
            <a href="https://www.facebook.com/kind.master.73/" target="_blank" rel="noreferrer" className="text-white/70 hover:text-white">
              Nguyen Huu Toan
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
