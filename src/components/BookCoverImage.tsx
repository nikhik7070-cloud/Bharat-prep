import { useState } from 'react';

interface BookCoverImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function BookCoverImage({
  src,
  alt,
  title,
  className = 'w-full h-36 object-cover rounded-sm border border-outline',
}: BookCoverImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} bg-surface-container flex flex-col items-center justify-center p-3 text-center gap-1.5`}
        role="img"
        aria-label={alt}
      >
        <span
          className="material-symbols-outlined text-title-lg text-primary"
          aria-hidden="true"
        >
          menu_book
        </span>
        <span className="font-headline text-body-sm font-semibold text-on-surface line-clamp-2">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
