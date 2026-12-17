import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const SHOWROOM = {
  address: '123 Truong Chinh, Dong Hung Thuan, District 12, Ho Chi Minh City',
  phone: '0377 504 378',
  phoneHref: 'tel:0377504378',
  email: 'royalmotocyclevietnam@gmail.com',
  hours: 'Mon – Sat · 8:00 – 18:00',
};

const EMPTY = { name: '', phone: '', address: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // There is no backend endpoint for contact messages, so the form opens the visitor's
  // mail app pre-filled instead of pretending to send. Easy to swap for an API later.
  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[0-9+\s().-]{8,}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const body = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Address: ${form.address}`,
      '',
      form.message,
    ].join('\n');
    window.location.href = `mailto:${SHOWROOM.email}?subject=${encodeURIComponent('Showroom enquiry')}&body=${encodeURIComponent(body)}`;
  };

  const field =
    'w-full rounded-2xl border bg-paper px-4 py-3.5 text-sm outline-none transition placeholder:text-ink/35 focus:border-crimson focus:bg-white';

  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-40 pb-24 text-white">
        <div className="absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-crimson/25 blur-3xl" />
        <div className="container-x relative">
          <p className="eyebrow !text-crimson-glow">Get in touch</p>
          <h1 className="mt-4 text-5xl font-extrabold sm:text-6xl">Visit the showroom.</h1>
          <p className="mt-4 max-w-xl text-white/70">Test ride, ask questions or simply say hello. We&apos;re always happy to help.</p>
        </div>
      </section>

      <section className="container-x mt-12 grid gap-8 pb-24 lg:grid-cols-12">
        {/* INFO */}
        <div className="space-y-4 lg:col-span-5">
          <InfoCard icon={MapPin} title="Address" value={SHOWROOM.address} />
          <InfoCard icon={Phone} title="Hotline" value={<a href={SHOWROOM.phoneHref} className="hover:text-crimson">{SHOWROOM.phone}</a>} />
          <InfoCard icon={Mail} title="Email" value={<a href={`mailto:${SHOWROOM.email}`} className="break-all hover:text-crimson">{SHOWROOM.email}</a>} />
          <InfoCard icon={Clock} title="Opening hours" value={SHOWROOM.hours} />
          <div className="overflow-hidden rounded-3xl shadow-card ring-1 ring-black/5">
            <iframe
              title="Showroom map"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d5381.295071058592!2d106.37830917309374!3d10.989772933136404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1svi!2s!4v1720705290395!5m2!1svi!2s"
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={submit} noValidate className="rounded-[32px] bg-white p-8 shadow-card ring-1 ring-black/5 sm:p-10 lg:col-span-7">
          <h2 className="text-3xl font-extrabold">Send us a message</h2>
          <p className="mt-2 text-sm text-ink/55">Your mail app will open with the details filled in.</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Field label="Full name" error={errors.name} className="sm:col-span-2">
              <input name="name" value={form.name} onChange={update} className={`${field} ${errors.name ? 'border-crimson' : 'border-transparent'}`} placeholder="Nguyen Van A" />
            </Field>
            <Field label="Phone" error={errors.phone}>
              <input name="phone" value={form.phone} onChange={update} inputMode="tel" className={`${field} ${errors.phone ? 'border-crimson' : 'border-transparent'}`} placeholder="0901 234 567" />
            </Field>
            <Field label="Address">
              <input name="address" value={form.address} onChange={update} className={`${field} border-transparent`} placeholder="District, City" />
            </Field>
            <Field label="Message" className="sm:col-span-2">
              <textarea name="message" rows={5} value={form.message} onChange={update} className={`${field} border-transparent`} placeholder="Which model are you interested in?" />
            </Field>
          </div>

          <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
            <Send size={16} /> Send message
          </button>
        </form>
      </section>
    </>
  );
}

function InfoCard({ icon: Icon, title, value }) {
  return (
    <div className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-crimson/10 text-crimson">
        <Icon size={20} />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-ink/45">{title}</div>
        <div className="mt-1 font-semibold">{value}</div>
      </div>
    </div>
  );
}

function Field({ label, error, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs font-medium text-crimson">{error}</span>}
    </label>
  );
}
