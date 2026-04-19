import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';
import { ENROLLMENT_URL } from '../data';

type FormState = {
  parent: string;
  phone: string;
  childAge: string;
  message: string;
  consent: boolean;
};

const INITIAL: FormState = {
  parent: '',
  phone: '',
  childAge: '',
  message: '',
  consent: false,
};

export default function EnrollmentForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const valid =
    form.parent.trim().length > 1 &&
    form.phone.trim().length >= 6 &&
    form.consent;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) {
      setError('Заполните имя, телефон и подтвердите согласие.');
      return;
    }
    setError(null);
    setSent(true);
    window.open(ENROLLMENT_URL, '_blank', 'noreferrer');
  };

  return (
    <section
      id="enroll"
      className="section bg-gradient-to-br from-brand-red to-brand-redDark text-white"
    >
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">
            Заявка
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-5xl">
            Оставьте контакты — свяжемся в рабочий день
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            Расскажем о свободных местах в группе по возрасту ребёнка, о
            документах и порядке зачисления.
          </p>

          <ul className="mt-8 space-y-3 text-white/90">
            {[
              'Консультация по возрасту ребёнка',
              'Список документов — почтой или в мессенджере',
              'Экскурсия по отделению по записи',
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-white/70" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="rounded-3xl bg-white p-6 text-brand-ink shadow-soft md:p-8">
            {sent ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-redLight text-brand-red">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold">Заявка принята</h3>
                <p className="max-w-sm text-brand-muted">
                  Мы откроем официальную форму в новой вкладке — заполните её,
                  чтобы связаться с нами быстрее.
                </p>
                <a
                  href={ENROLLMENT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  Открыть форму ещё раз
                </a>
              </div>
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  <Field
                    label="Ваше имя"
                    placeholder="Как к вам обращаться"
                    value={form.parent}
                    onChange={(v) => setForm({ ...form, parent: v })}
                    required
                  />
                  <Field
                    label="Телефон"
                    placeholder="+7 (___) ___-__-__"
                    value={form.phone}
                    onChange={(v) => setForm({ ...form, phone: v })}
                    type="tel"
                    required
                  />
                  <Field
                    label="Возраст ребёнка"
                    placeholder="Например, 4 года"
                    value={form.childAge}
                    onChange={(v) => setForm({ ...form, childAge: v })}
                  />
                  <Field
                    label="Удобное время звонка"
                    placeholder="Например, после 14:00"
                    value={form.message}
                    onChange={(v) => setForm({ ...form, message: v })}
                  />
                </div>

                <label className="mt-5 flex items-start gap-3 text-sm text-brand-muted">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) =>
                      setForm({ ...form, consent: e.target.checked })
                    }
                    className="mt-0.5 h-5 w-5 rounded border-brand-line text-brand-red focus:ring-brand-red"
                  />
                  <span>
                    Согласен(на) на обработку персональных данных в соответствии
                    с 152-ФЗ.
                  </span>
                </label>

                {error && (
                  <p className="mt-3 text-sm font-medium text-brand-red">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary mt-6 w-full md:w-auto"
                  disabled={!valid}
                >
                  Отправить заявку <Send className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-brand-ink">
        {label}
        {required && <span className="text-brand-red"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-base outline-none ring-brand-red/20 transition placeholder:text-brand-muted/70 focus:border-brand-red focus:ring-4"
      />
    </label>
  );
}
