import { Mail, MapPin, Phone } from 'lucide-react';
import {
  ADDRESS,
  EMAIL_GENERAL,
  EMAIL_HEAD,
  HEAD_NAME,
  HEAD_ROLE,
  PHONE,
  PHONE_TEL,
} from '../data';

const MAP_QUERY = encodeURIComponent('ул. Удальцова, 40, Москва');

export default function Contacts() {
  return (
    <section id="contacts" className="section bg-white">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Контакты</span>
          <h2 className="section-title mt-4">Как нас найти</h2>
          <p className="section-lead">
            ДО № 1 располагается в шаговой доступности от метро Проспект
            Вернадского. Вход на территорию — по пропуску.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <ContactCard
              icon={<MapPin className="h-5 w-5" />}
              title="Адрес"
              value={ADDRESS}
              href={`https://yandex.ru/maps/?text=${MAP_QUERY}`}
            />
            <ContactCard
              icon={<Phone className="h-5 w-5" />}
              title="Телефон отделения"
              value={PHONE}
              href={PHONE_TEL}
            />
            <ContactCard
              icon={<Mail className="h-5 w-5" />}
              title="Общая почта"
              value={EMAIL_GENERAL}
              href={`mailto:${EMAIL_GENERAL}`}
            />
            <ContactCard
              icon={<Mail className="h-5 w-5" />}
              title={HEAD_ROLE}
              value={`${HEAD_NAME} · ${EMAIL_HEAD}`}
              href={`mailto:${EMAIL_HEAD}`}
            />
          </div>

          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl shadow-card ring-1 ring-brand-line">
              <iframe
                title="Карта ДО № 1"
                src={`https://yandex.ru/map-widget/v1/?text=${MAP_QUERY}&z=16`}
                className="h-[420px] w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  title,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-card ring-1 ring-brand-line transition hover:-translate-y-0.5 hover:shadow-soft"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-redLight text-brand-red">
        {icon}
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
          {title}
        </div>
        <div className="mt-1 font-semibold text-brand-ink">{value}</div>
      </div>
    </a>
  );
}
