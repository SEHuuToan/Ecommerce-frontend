import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function SectionHeading({ eyebrow, title, link }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      </div>
      {link && (
        <Link to={link.to} className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-crimson">
          {link.label}
          <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
