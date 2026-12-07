export default function BrandWordmark({
  name = 'INTECH CHEMICALS',
  color = '#ffffff',
  height = 20,
  className = '',
  style = {},
}) {
  const normalized = (name || 'INTECH CHEMICALS').trim();
  const isDefaultBrand = normalized.toUpperCase() === 'INTECH CHEMICALS';

  if (!isDefaultBrand) {
    return (
      <span
        className={`font-brand ${className}`}
        style={{
          color,
          fontSize: `${Math.round(height * 1.1)}px`,
          lineHeight: 1.12,
          display: 'inline-block',
          ...style,
        }}
      >
        {normalized}
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={normalized}
      className={className}
      style={{
        display: 'inline-block',
        height: `${height}px`,
        aspectRatio: '1058 / 89',
        maxWidth: '100%',
        backgroundColor: color,
        maskImage: 'url(/assets/intech-wordmark-mask.png)',
        WebkitMaskImage: 'url(/assets/intech-wordmark-mask.png)',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskPosition: 'left center',
        WebkitMaskPosition: 'left center',
        flexShrink: 0,
        transition: 'background-color 0.2s ease',
        ...style,
      }}
    />
  );
}

