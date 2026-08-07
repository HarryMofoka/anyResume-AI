'use client';

export function TemplateThumbnail({ template, className = '' }: TemplateThumbnailProps) {
  const Thumb = thumbnails[template] || ClassicThumb;
  return (
    <div className={`overflow-hidden rounded-md bg-white ${className}`}>
      <Thumb />
    </div>
  );
}
