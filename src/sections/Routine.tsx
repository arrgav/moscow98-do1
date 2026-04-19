import { motion } from 'framer-motion';
import { Clock3 } from 'lucide-react';
import { ROUTINE } from '../data';

export default function Routine() {
  return (
    <section
      id="routine"
      className="section relative overflow-hidden bg-brand-slateLight"
    >
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-brand-red/8 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-white/60 blur-3xl" />
      </div>

      <div className="container-page relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">Режим дня</span>
          <h2 className="section-title mt-4 text-brand-red">
            Ритм, к которому дети привыкают за неделю
          </h2>
          <p className="section-lead">
            Ориентируемся на нормы СанПиН. День построен так, чтобы учёба,
            игра, сон и прогулки чередовались без перегрузки.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-card ring-1 ring-brand-line">
            <Clock3 className="h-5 w-5 text-brand-red" />
            <div>
              <div className="text-sm font-semibold text-brand-ink">
                Режим работы
              </div>
              <div className="text-sm text-brand-muted">
                Пн – Пт · 07:00 – 19:00
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ol className="relative space-y-3 border-l border-brand-line pl-6">
            {ROUTINE.map((r, i) => (
              <motion.li
                key={r.time}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="relative rounded-2xl bg-white p-5 shadow-card ring-1 ring-brand-line transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="absolute -left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-brand-red ring-4 ring-brand-slateLight" />
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <span className="font-display text-lg font-semibold text-brand-ink">
                    {r.title}
                  </span>
                  <span className="font-mono text-sm font-semibold text-brand-red">
                    {r.time}
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
