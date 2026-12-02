import React, { useState } from 'react';
import { SvgSceneKey } from '../data/hueData';
import { HueArtworkFallback } from './HueArtworkFallback';

interface ResilientImageProps {
  src?: string;
  alt: string;
  svgScene: SvgSceneKey;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  svgScene,
  className = 'w-full h-full object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return <HueArtworkFallback scene={svgScene} title={alt} className={className} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
