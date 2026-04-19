import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import {
  ADDRESS,
  ENROLLMENT_URL,
  HERO_PHOTO,
  HERO_VIDEO,
  HERO_VIDEO_POSTER,
  PHONE,
  PHONE_TEL,
} from '../data';

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_VIDEO_POSTER}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/80 to-brand-cream/95" />
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(216,35,42,0.12),transparent_55%)]" />
      </div>

      <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            ГБОУ ЦОиС «Москва-98» Москомспорта
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-5 font-display text-[2.1rem] font-bold leading-[1.05] tracking-tight text-brand-ink sm:text-5xl lg:text-[3.6rem]"
          >
            Дошкольное отделение
            <span className="block text-brand-red">№ 1</span>
            <span className="mt-2 block text-2xl font-semibold text-brand-graphite sm:text-3xl lg:text-4xl">
              ул. Удальцова, д. 40
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-6 max-w-xl text-lg text-brand-graphite"
          >
            Детский сад в составе центра образования и спорта «Москва-98».
            Принимаем детей с 1,6 до 7 лет — шесть возрастных групп, собственная
            спортивная инфраструктура, бережная адаптация.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={ENROLLMENT_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Записаться <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#groups" className="btn-outline">
              Наши группы
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-brand-graphite"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-red" />
              {ADDRESS}
            </span>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 font-semibold hover:text-brand-red"
            >
              <Phone className="h-4 w-4 text-brand-red" />
              {PHONE}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="relative lg:col-span-5"
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-red/15 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] bg-white/60 p-2 shadow-soft ring-1 ring-white/60 backdrop-blur">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem]">
              <img
                src={HERO_PHOTO}
                alt="Воспитанники ДО № 1"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/60 via-brand-ink/10 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/95 px-5 py-4 shadow-soft">
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red">
                  Приём заявок открыт
                </div>
                <div className="mt-1 font-display text-lg font-semibold text-brand-ink">
                  6 групп · возраст 1,6 – 7 лет
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
