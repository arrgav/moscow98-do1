import { useEffect, useState } from 'react';
import { ENROLLMENT_URL } from '../data';

export default function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 transition-all duration-300 md:hidden ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <a
        href={ENROLLMENT_URL}
        target="_blank"
        rel="noreferrer"
        className="pointer-events-auto btn-primary w-full max-w-sm shadow-soft"
      >
        Записаться в ДО № 1
      </a>
    </div>
  );
}
