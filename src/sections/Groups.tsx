import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ENROLLMENT_URL, GROUPS } from '../data';

export default function Groups() {
  return (
    <section id="groups" className="section bg-white">
      <div className="container-page">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Группы</span>
            <h2 className="section-title mt-4">
              Шесть групп — от 1,6 до 7 лет
            </h2>
            <p className="section-lead">
              Зачисление — по возрасту на 1 сентября. Наличие мест уточняйте
              у старшего воспитателя.
            </p>
          </div>
          <a
            href={ENROLLMENT_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-primary whitespace-nowrap"
          >
            Подать заявку <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g, i) => (
            <motion.article
              key={`${g.number}-${g.title}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-brand-cream p-6 shadow-card ring-1 ring-brand-line transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">
                    Группа № {g.number}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold">
                    {g.title}
                  </h3>
                </div>
                <div className="rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">
                  {g.age}
                </div>
              </div>
              <p className="mt-4 text-sm text-brand-muted">{g.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
