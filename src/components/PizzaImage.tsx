import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface PizzaImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function PizzaImage({
  src,
  alt,
  className = '',
  priority = false,
}: PizzaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-stone-800 via-stone-900 to-[#33181B] text-stone-200 p-6 text-center ${className}`}
      >
        <Utensils className="h-7 w-7 text-[#E06D75] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-stone-100 max-w-[20ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
