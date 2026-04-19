import { Mail, Phone, UserRound } from 'lucide-react';
import { EMAIL_HEAD, HEAD_NAME, HEAD_ROLE, PHONE, PHONE_TEL } from '../data';

export default function Staff() {
  return (
    <section id="staff" className="section bg-white">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="eyebrow">Педагоги</span>
          <h2 className="section-title mt-4">
            Команда, которой можно доверять
          </h2>
          <p className="section-lead">
            В ДО № 1 работают только квалифицированные воспитатели с большим
            опытом работы. Каждый педагог — профессионал, любящий детей и
            находящий индивидуальный подход.
          </p>

          <ul className="mt-8 space-y-3 text-brand-graphite">
            {[
              'Высшее педагогическое образование и регулярные аттестации',
              'Опыт работы в государственных дошкольных учреждениях',
              'Музыкальный руководитель, инструктор по физкультуре, логопед',
              'Медицинский работник на территории отделения',
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-redLight via-brand-cream to-white p-8 shadow-card ring-1 ring-brand-line md:p-10">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-red/10 blur-2xl" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-brand-line md:h-32 md:w-32">
                <UserRound className="h-14 w-14 text-brand-red" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red">
                  {HEAD_ROLE}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                  {HEAD_NAME}
                </h3>
                <p className="mt-3 max-w-md text-sm text-brand-muted">
                  Ответит на вопросы о зачислении, адаптации, программе и
                  режиме работы отделения.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={PHONE_TEL}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-card ring-1 ring-brand-line hover:text-brand-red"
                  >
                    <Phone className="h-4 w-4 text-brand-red" /> {PHONE}
                  </a>
                  <a
                    href={`mailto:${EMAIL_HEAD}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-card ring-1 ring-brand-line hover:text-brand-red"
                  >
                    <Mail className="h-4 w-4 text-brand-red" /> {EMAIL_HEAD}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
