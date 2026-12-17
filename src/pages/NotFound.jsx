import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-40 text-center">
      <p className="font-display text-[120px] font-extrabold leading-none text-crimson sm:text-[180px]">404</p>
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">This road leads nowhere.</h1>
      <p className="mt-3 max-w-md text-ink/60">The page you&apos;re looking for has moved or never existed.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-primary">Back to home <ArrowRight size={16} /></Link>
        <Link to="/motor" className="btn-outline">Browse models</Link>
      </div>
    </section>
  );
}
