import { motion } from 'framer-motion';
import {
  Award,
  Dumbbell,
  Layers,
  School,
  Sparkles,
  Users,
} from 'lucide-react';
import { ADVANTAGES } from '../data';

const ICONS = [Layers, Dumbbell, Users, School, Sparkles, Award];

export default function Advantages() {
  return (
    <section id="advantages" className="section bg-brand-cream">
      <div className="container-page">
        <div className="max-w-3xl">
          <span className="eyebrow">Что отличает ДО № 1</span>
          <h2 className="section-title mt-4">
            Что получают воспитанники и родители
          </h2>
          <p className="section-lead">
            Не просто детский сад, а первая ступень в маршруте «детский сад →
            школа → секция». Ниже — о практической стороне.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((a, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-card ring-1 ring-brand-line transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-brand-redLight transition group-hover:scale-125" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white shadow-soft">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug">
                    {a.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                    {a.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
