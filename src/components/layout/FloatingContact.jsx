import { MessageCircle, Phone } from 'lucide-react';

export default function FloatingContact() {
  const base =
    'grid h-14 w-14 place-items-center rounded-full shadow-lift transition duration-300 hover:-translate-y-1 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2';
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a href="https://zalo.me/0377504378" target="_blank" rel="noreferrer" aria-label="Chat on Zalo"
        className={`${base} bg-[#0068FF] text-white`}>
        <MessageCircle size={24} />
      </a>
      <a href="tel:0377504378" aria-label="Call the showroom" className={`${base} bg-crimson text-white`}>
        <Phone size={22} />
      </a>
    </div>
  );
}
