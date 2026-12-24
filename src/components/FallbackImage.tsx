import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

/** An image that shows a labelled teal panel instead of an empty box if the file cannot load. */
export const FallbackImage: React.FC<React.ImgHTMLAttributes<HTMLImageElement>> = ({ alt = '', className = '', loading = 'lazy', ...rest }) => {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (failedSrc && failedSrc === rest.src) {
    return (
      <span role="img" aria-label={alt} className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F2C36] to-[#163F4D] p-4 text-center text-[#6FE3D8] ${className}`}>
        <ImageOff className="w-6 h-6" aria-hidden="true" />
        <span className="text-xs text-white/70">{alt}</span>
      </span>
    );
  }

  return <img {...rest} alt={alt} loading={loading} decoding="async" className={className} onError={() => setFailedSrc(rest.src)} />;
};
