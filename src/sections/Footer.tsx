import { Mail, MapPin, Phone } from 'lucide-react';
import {
  ADDRESS,
  EMAIL_GENERAL,
  PHONE,
  PHONE_TEL,
  SCHOOL_SITE,
} from '../data';

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-white/80">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="Москва-98" className="h-12 w-auto" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red">
                Москва-98
              </div>
              <div className="font-display text-lg font-semibold text-white">
                Дошкольное отделение № 1
              </div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">
            ГБОУ «Центр образования и спорта „Москва-98“» Департамента спорта
            города Москвы. Государственное образовательное учреждение.
          </p>
          <a
            href={SCHOOL_SITE}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex text-sm font-semibold text-white hover:text-brand-red"
          >
            moscow98.mossport.ru →
          </a>
        </div>

        <div className="lg:col-span-3">
          <div className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
            Разделы
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ['#about', 'О ДО № 1'],
              ['#advantages', 'Преимущества'],
              ['#groups', 'Группы'],
              ['#routine', 'Режим дня'],
              ['#staff', 'Педагоги'],
              ['#faq', 'Вопросы и ответы'],
              ['#contacts', 'Контакты'],
            ].map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-white/70 transition hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <div className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
            Контакты
          </div>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <span>{ADDRESS}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <a href={PHONE_TEL} className="hover:text-white">
                {PHONE}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <a
                href={`mailto:${EMAIL_GENERAL}`}
                className="hover:text-white"
              >
                {EMAIL_GENERAL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} ГБОУ ЦОиС «Москва-98» Москомспорта.
            Все права защищены.
          </div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">
              Политика конфиденциальности
            </a>
            <a href="#" className="hover:text-white">
              Согласие на обработку ПДн
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
