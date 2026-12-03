import React, { useEffect, useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Preserva integralmente a logomarca original do Clube Vivere.
 * Em fundos escuros aplica inversão limpa para manter nitidez e contraste.
 */
const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = 'h-9',
}) => {
  const { data } = useSiteData();
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [data.brand.logoUrl]);

  if (hasError || !data.brand.logoUrl) {
    return (
      <span
        className={`font-display font-bold tracking-tight text-xl whitespace-nowrap ${
          variant === 'light' ? 'text-white' : 'text-graphite-900'
        }`}
      >
        {data.brand.name}
      </span>
    );
  }

  return (
    <img
      src={data.brand.logoUrl}
      alt={data.brand.name}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${className} w-auto object-contain select-none ${
        variant === 'light'
          ? 'brightness-0 invert'
          : 'mix-blend-multiply'
      }`}
    />
  );
};

export default BrandLogo;
