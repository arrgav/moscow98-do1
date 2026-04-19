import { motion } from 'framer-motion';
import { Activity, Waves } from 'lucide-react';
import { SPORTS } from '../data';

export default function Sports() {
  return (
    <section className="section bg-brand-cream">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Спортшкола «Москва-98»</span>
            <h2 className="section-title mt-4">
              Секции, в которые могут продолжить ходить выпускники
            </h2>
            <p className="section-lead">
              ЦОиС «Москва-98» развивает пять направлений подготовки. Дети
              знакомятся с ними ещё в саду — на физкультуре и спортивных
              праздниках.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {SPORTS.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 shadow-card ring-1 ring-brand-line transition hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-redLight text-brand-red">
                      {s.toLowerCase().includes('плавание') ? (
                        <Waves className="h-5 w-5" />
                      ) : (
                        <Activity className="h-5 w-5" />
                      )}
                    </div>
                    <span className="font-display text-lg font-semibold">{s}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
