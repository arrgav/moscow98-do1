import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import Logo from '../components/Logo';
import { ENROLLMENT_URL, PHONE, PHONE_TEL } from '../data';

const NAV = [
  { href: '#about', label: 'О ДО № 1' },
  { href: '#advantages', label: 'Преимущества' },
  { href: '#groups', label: 'Группы' },
  { href: '#routine', label: 'Режим дня' },
  { href: '#staff', label: 'Педагоги' },
  { href: '#faq', label: 'Вопросы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all ${
        scrolled
          ? 'bg-white/90 backdrop-blur shadow-[0_1px_0_0_rgba(17,17,17,0.06)]'
          : 'bg-white/60 backdrop-blur'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-20">
        <a href="#top" className="flex items-center gap-3">
          <Logo className="h-10 w-auto md:h-12" />
          <div className="hidden flex-col leading-tight sm:flex">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red">
              Москва-98
            </span>
            <span className="text-sm font-medium text-brand-graphite">
              Дошкольное отделение № 1
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-brand-graphite transition hover:text-brand-red"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className="hidden items-center gap-2 text-sm font-semibold text-brand-ink hover:text-brand-red md:inline-flex"
          >
            <Phone className="h-4 w-4 text-brand-red" />
            {PHONE}
          </a>
          <a
            href={ENROLLMENT_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex btn-primary !px-5 !py-2.5 text-sm"
          >
            Записаться
          </a>
          <button
            type="button"
            aria-label="Открыть меню"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-redLight text-brand-red lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-brand-line bg-white lg:hidden">
          <nav className="container-page flex flex-col py-3">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-brand-graphite hover:bg-brand-redLight hover:text-brand-red"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PHONE_TEL}
              className="mt-2 inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-brand-ink"
            >
              <Phone className="h-4 w-4 text-brand-red" /> {PHONE}
            </a>
            <a
              href={ENROLLMENT_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-3"
              onClick={() => setOpen(false)}
            >
              Записаться
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
