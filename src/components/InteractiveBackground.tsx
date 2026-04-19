import { useEffect } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Глобальный фон, мягко реагирующий на мышь и касания.
 * Два радиальных градиента следуют за курсором на пружине,
 * плюс несколько медленно дрейфующих «аврора»-пятен.
 */
export default function InteractiveBackground() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.35);
  const sx = useSpring(mx, { stiffness: 40, damping: 22, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 40, damping: 22, mass: 0.8 });

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      mx.set(t.clientX / window.innerWidth);
      my.set(t.clientY / window.innerHeight);
    };
    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('touchmove', onTouch);
    };
  }, [mx, my]);

  const x1 = useTransform(sx, (v) => `${v * 100}%`);
  const y1 = useTransform(sy, (v) => `${v * 100}%`);
  const x2 = useTransform(sx, (v) => `${(1 - v) * 100}%`);
  const y2 = useTransform(sy, (v) => `${(1 - v) * 100}%`);

  const image = useMotionTemplate`
    radial-gradient(520px circle at ${x1} ${y1}, rgba(216, 35, 42, 0.14), transparent 45%),
    radial-gradient(720px circle at ${x2} ${y2}, rgba(58, 61, 69, 0.08), transparent 55%)
  `;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="absolute inset-0" style={{ backgroundImage: image }} />
      <div className="absolute -left-32 top-1/4 h-[32rem] w-[32rem] rounded-full bg-brand-red/10 blur-3xl animate-[drift_22s_ease-in-out_infinite]" />
      <div className="absolute right-[-10rem] top-2/3 h-[36rem] w-[36rem] rounded-full bg-brand-red/8 blur-3xl animate-[drift2_28s_ease-in-out_infinite]" />
      <div className="absolute left-1/3 top-[-8rem] h-[22rem] w-[22rem] rounded-full bg-brand-slateLight blur-3xl animate-[drift_32s_ease-in-out_infinite]" />
    </div>
  );
}
