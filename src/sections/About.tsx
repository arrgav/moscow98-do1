import { motion } from 'framer-motion';
import { Building2, GraduationCap, Heart, Shield } from 'lucide-react';

const POINTS = [
  {
    icon: Building2,
    title: 'Часть комплекса «Москва-98»',
    text: 'Детский сад, начальная школа, профильные классы и спортивные секции — в одной структуре.',
  },
  {
    icon: Heart,
    title: 'Внимание к каждому ребёнку',
    text: 'Темп и задачи подбираются по возрасту и особенностям. Воспитатель знает каждого.',
  },
  {
    icon: Shield,
    title: 'Закрытая территория',
    text: 'Пропускной режим, медицинский кабинет, видеонаблюдение, оборудованная прогулочная зона.',
  },
  {
    icon: GraduationCap,
    title: 'Переход в школу без стресса',
    text: 'Выпускники ДО № 1 продолжают обучение в начальной школе «Москва-98» — в знакомой среде.',
  },
];

export default function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="eyebrow">О дошкольном отделении</span>
          <h2 className="section-title mt-4">
            Государственный детский сад со спортивным характером
          </h2>
          <p className="section-lead">
            ДО № 1 входит в ГБОУ «Центр образования и спорта „Москва-98“»
            Москомспорта. Работаем с детьми с полутора до семи лет, готовим
            к школе через игру, движение и живой интерес.
          </p>
          <div className="mt-6 rounded-2xl border-l-4 border-brand-red bg-brand-cream p-5">
            <p className="text-brand-graphite">
              «В отделении работают квалифицированные воспитатели — педагоги
              с профильным образованием и многолетним опытом».
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {POINTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="card flex flex-col gap-3 hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-redLight text-brand-red">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-brand-muted">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
