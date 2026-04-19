import { useState } from 'react';

type Props = {
  className?: string;
  alt?: string;
};

/**
 * Централизованный логотип.
 * Первым грузит /logo.png (фирменный файл от заказчика).
 * Если файла ещё нет — падает на SVG-плейсхолдер /logo.svg.
 * object-contain гарантирует, что логотип не искажается по высоте/ширине.
 */
export default function Logo({
  className = 'h-12 w-auto',
  alt = 'ЦОиС «Москва-98»',
}: Props) {
  const [src, setSrc] = useState('/logo.png');
  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="async"
      className={`object-contain ${className}`}
      onError={() => {
        if (src !== '/logo.svg') setSrc('/logo.svg');
      }}
    />
  );
}
