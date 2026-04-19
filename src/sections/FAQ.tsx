import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ as FAQ_ITEMS } from '../data';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-white">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="eyebrow">Вопросы и ответы</span>
          <h2 className="section-title mt-4">Коротко о главном</h2>
          <p className="section-lead">
            Если не нашли ответ — позвоните или оставьте заявку, свяжемся
            в рабочий день.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-brand-line rounded-3xl bg-white ring-1 ring-brand-line">
            {FAQ_ITEMS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-start justify-between gap-6 px-6 py-5 text-left transition hover:bg-brand-cream"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg font-semibold text-brand-ink">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-brand-red transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-brand-muted">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
