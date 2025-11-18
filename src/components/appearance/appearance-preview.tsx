'use client';

import { useRef, useEffect, useState } from 'react';
import type { Theme } from '@/app/dashboard/appearance/page';
import { Skeleton } from '../ui/skeleton';

interface AppearancePreviewProps {
  theme: Theme;
}

function hexToRgb(hex: string): [number, number, number] | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? [
        parseInt(result[1], 16),
        parseInt(result[2], 16),
        parseInt(result[3], 16),
      ]
    : null;
}

export default function AppearancePreview({ theme }: AppearancePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  const applyStyles = () => {
    const iframe = iframeRef.current;
    if (iframe && iframe.contentDocument) {
      const doc = iframe.contentDocument;
      const body = doc.body;

      if(body) {
        body.style.setProperty('--public-bg-color', theme.backgroundColor);
        body.style.setProperty('--public-primary-color', theme.primaryColor);
        body.style.setProperty('--public-font-family', theme.fontFamily);
        body.style.fontFamily = `var(--public-font-family), sans-serif`;
        body.style.backgroundColor = `var(--public-bg-color)`;

        const rgb = hexToRgb(theme.backgroundColor);
        const brightness = rgb ? (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000 : 128;
        const textColor = brightness > 128 ? 'black' : 'white';
        
        const h1 = doc.querySelector('h1');
        if (h1) h1.style.color = textColor;
        const p = doc.querySelector('p');
        if (p) p.style.color = textColor;
        
        const buttons = doc.querySelectorAll('a[href]');
        buttons.forEach(btn => {
            const button = btn as HTMLElement;
            button.style.backgroundColor = theme.primaryColor;

            const btnRgb = hexToRgb(theme.primaryColor);
            const btnBrightness = btnRgb ? (btnRgb[0] * 299 + btnRgb[1] * 587 + btnRgb[2] * 114) / 1000 : 128;
            const btnTextColor = btnBrightness > 128 ? 'black' : 'white';
            button.style.color = btnTextColor;
            button.style.border = `2px solid ${btnTextColor}`;
        });
      }
    }
  };

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleLoad = () => {
      setIsLoading(false);
      applyStyles();
    };
    
    iframe.addEventListener('load', handleLoad);

    if (iframe.contentDocument && iframe.contentDocument.readyState === 'complete') {
       handleLoad();
    }

    return () => {
      iframe.removeEventListener('load', handleLoad);
    };

  }, []);
  
  useEffect(() => {
    if (!isLoading) {
       applyStyles();
    }
  }, [theme, isLoading]);


  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-xl border-4 border-foreground bg-primary/10">
      {isLoading && <Skeleton className="h-full w-full" />}
      <iframe
        ref={iframeRef}
        src="/u/user"
        className={`h-full w-full transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        title="Live Preview"
      />
    </div>
  );
}
