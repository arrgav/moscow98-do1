import { motion } from 'framer-motion';
import { GALLERY } from '../data';

export default function Gallery() {
  return (
    <section id="gallery" className="section bg-white">
      <div className="container-page">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Галерея</span>
            <h2 className="section-title mt-4">Как проходит день в ДО № 1</h2>
            <p className="section-lead">
              Фотографии — из жизни воспитанников. Будут заменены на материалы
              отделения.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {GALLERY.map((photo, i) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className={`group relative overflow-hidden rounded-2xl ring-1 ring-brand-line ${
                i === 0 ? 'row-span-2 md:row-span-2 aspect-[3/4]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
