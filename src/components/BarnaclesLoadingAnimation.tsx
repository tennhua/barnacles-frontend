import React, { useEffect, useRef, useState } from 'react';
import './BarnaclesLoadingAnimation.css';

// Minimal typings to avoid explicit any while using GSAP via CDN
type GsapTimeline = {
  to: (target: string | Element | Element[], vars: Record<string, unknown>, position?: string) => GsapTimeline;
  set: (target: string | Element | Element[], vars: Record<string, unknown>) => GsapTimeline;
  call: (callback: () => void) => GsapTimeline;
};

type GsapUtils = { toArray: (selector: string) => Element[] };

type GsapGlobal = {
  set: (target: string | Element | Element[], vars: Record<string, unknown>) => void;
  timeline: (vars?: Record<string, unknown>) => GsapTimeline;
  utils: GsapUtils;
  killTweensOf: (target: string | Element | Element[]) => void;
  registerPlugin?: (plugin: unknown) => void;
};

declare global {
  interface Window {
    gsap?: GsapGlobal;
    CustomEase?: { create: (name: string, definition: string) => void };
  }
}

interface BarnaclesLoadingAnimationProps {
  onComplete: () => void;
}

export const BarnaclesLoadingAnimation: React.FC<BarnaclesLoadingAnimationProps> = ({ onComplete }) => {
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Dynamic script loading
    const loadScript = (src: string) => {
      return new Promise<void>((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.onload = () => resolve();
        document.head.appendChild(script);
      });
    };

    const loadGSAP = async () => {
      if (window.gsap) return;
      
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/CustomEase.min.js');
      // We don't really need ScrollTrigger for this animation, but keeping it if it was in original
      // await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js');
    };

    // Split text utility
    const splitText = (element: HTMLElement, type: 'chars' | 'lines' = 'chars') => {
      if (!element) return { chars: [], lines: [] };

      const text = element.textContent?.trim() || '';
      element.innerHTML = '';

      if (type === 'chars') {
        const chars = text.split('');
        chars.forEach((char) => {
          const span = document.createElement('span');
          span.textContent = char === ' ' ? '\u00A0' : char;
          span.classList.add('char');
          span.style.display = 'inline-block';
          element.appendChild(span);
        });
        return { chars: Array.from(element.querySelectorAll('.char')) as HTMLElement[] };
      } else if (type === 'lines') {
        const words = text.split(/\s+/).filter(word => word.length > 0);
        if (words.length === 0) return { lines: [] };

        const computedStyle = getComputedStyle(element);
        const elementWidth = element.offsetWidth || parseFloat(computedStyle.width) || element.clientWidth;

        const measureEl = document.createElement('div');
        measureEl.style.position = 'absolute';
        measureEl.style.visibility = 'hidden';
        measureEl.style.width = elementWidth + 'px';
        // Copy styles (explicitly assign known properties)
        measureEl.style.fontSize = computedStyle.fontSize;
        measureEl.style.fontFamily = computedStyle.fontFamily;
        measureEl.style.fontWeight = computedStyle.fontWeight as string;
        measureEl.style.fontStyle = computedStyle.fontStyle;
        measureEl.style.letterSpacing = computedStyle.letterSpacing;
        measureEl.style.wordSpacing = computedStyle.wordSpacing;
        measureEl.style.lineHeight = computedStyle.lineHeight;
        measureEl.style.whiteSpace = 'normal';
        
        document.body.appendChild(measureEl);

        const lines: HTMLDivElement[] = [];
        let currentLine: string[] = [];
        let currentLineText = '';
        let lastHeight = 0;

        words.forEach((word) => {
          const testText = currentLineText + (currentLineText ? ' ' : '') + word;
          measureEl.textContent = testText;
          // Force reflow
          void measureEl.offsetHeight;

          const currentHeight = measureEl.offsetHeight;
          const lineHeight = parseFloat(computedStyle.lineHeight) || parseFloat(computedStyle.fontSize) * 1.2;

          if (currentHeight > lastHeight + lineHeight * 0.5 && currentLine.length > 0) {
            const lineDiv = document.createElement('div');
            lineDiv.classList.add('line');
            lineDiv.style.display = 'block';
            lineDiv.style.overflow = 'hidden';
            lineDiv.style.width = '100%';

            currentLine.forEach((w, i) => {
              const wordSpan = document.createElement('span');
              wordSpan.textContent = w;
              wordSpan.style.whiteSpace = 'nowrap';
              if (i < currentLine.length - 1) wordSpan.textContent += ' ';
              lineDiv.appendChild(wordSpan);
            });

            element.appendChild(lineDiv);
            lines.push(lineDiv);

            currentLine = [word];
            currentLineText = word;
            measureEl.textContent = word;
            lastHeight = measureEl.offsetHeight;
          } else {
            currentLine.push(word);
            currentLineText = testText;
            lastHeight = currentHeight;
          }
        });

        if (currentLine.length > 0) {
          const lineDiv = document.createElement('div');
          lineDiv.classList.add('line');
          lineDiv.style.display = 'block';
          lineDiv.style.overflow = 'hidden';
          lineDiv.style.width = '100%';

          currentLine.forEach((w, i) => {
            const wordSpan = document.createElement('span');
            wordSpan.textContent = w;
            wordSpan.style.whiteSpace = 'nowrap';
            if (i < currentLine.length - 1) wordSpan.textContent += ' ';
            lineDiv.appendChild(wordSpan);
          });

          element.appendChild(lineDiv);
          lines.push(lineDiv);
        }

        document.body.removeChild(measureEl);
        return { lines };
      }

      return { chars: [], lines: [] };
    };

    const run = async () => {
      await loadGSAP();

      if (!window.gsap) {
        onComplete();
        return;
      }

      if (window.CustomEase) {
        window.gsap.registerPlugin?.(window.CustomEase);
        window.CustomEase.create("hop", "0.9, 0, 0.1, 1");
      }

      const container = containerRef.current;
      if (!container) return;

      const preloaderHeaderEl = container.querySelector('.preloader-header a') as HTMLElement | null;
      const preloaderCopyEl = container.querySelector('.preloader-copy p') as HTMLElement | null;

      if (!preloaderHeaderEl || !preloaderCopyEl) {
        onComplete();
        return;
      }

      const splitPreloaderHeader = splitText(preloaderHeaderEl, 'chars');
      const splitPreloaderCopy = splitText(preloaderCopyEl, 'lines');

      const chars = splitPreloaderHeader.chars ?? [];
      const lines = splitPreloaderCopy.lines ?? [];

      if (chars.length) {
        window.gsap!.set(chars, { yPercent: (i: number) => i % 2 === 0 ? -100 : 100 });
      }

      if (lines.length) {
        window.gsap!.set(lines, { yPercent: 100 });
      }

      const preloaderImages = Array.from(container.querySelectorAll<HTMLElement>('.preloader-images .img'));
      const progressBar = container.querySelector('.progress-bar');
      const preloader = container.querySelector('.preloader');
      const preloaderHeader = container.querySelector('.preloader-header');

      const t1 = window.gsap!.timeline({ delay: 0.25 });

      if (progressBar) {
        t1.to(progressBar, {
          scaleX: 1,
          duration: 4,
          ease: "power3.inOut",
        })
        .set(progressBar, { transformOrigin: 'right' })
        .to(progressBar, {
          scaleX: 0,
          duration: 1,
          ease: "power3.in",
        });
      }

      if (preloaderImages.length) {
        preloaderImages.forEach((preloaderImg, index) => {
          t1.to(
            preloaderImg, {
              clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
              duration: 1,
              ease: window.CustomEase ? "hop" : "power3.out",
              delay: index * 0.75,
            },
            '-=5'
          );
        });
      }

      if (chars.length) {
        t1.to(chars, {
          yPercent: 0,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.02,
        }, '-=3');
      }
      
      if (lines.length) {
        t1.to(lines, {
          yPercent: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.1,
        }, '-=1');
      }

      if (preloader) {
        t1.to(preloader, {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
          duration: 1.5,
          ease: "power3.inOut",
        }, '-=0.5');
      }

      if (preloaderHeader) {
        t1.to(preloaderHeader, {
          yPercent: -140,
          duration: 1,
          ease: "power3.inOut",
        }, '-=1.5');
      }

      if (preloader) {
        t1.set(preloader, { display: 'none' });
      }

      t1.call(() => {
        setIsLoading(false);
        setTimeout(() => {
          onComplete();
        }, 500);
      });
    };

    const timer = setTimeout(run, 100);

    return () => {
      clearTimeout(timer);
      if (window.gsap) {
        window.gsap.killTweensOf('*');
      }
    };
  }, [onComplete]);

  if (!isLoading) return null;

  return (
    <div className="loading-animation" ref={containerRef}>
      <div className="preloader">
        <div className="progress-bar"></div>

        <div className="preloader-images">
          <div className="img"><img src="/images/x.webp" alt="Loading image 1" /></div>
          <div className="img"><img src="/images/s.webp" alt="Loading image 2" /></div>
          <div className="img"><img src="/images/b.webp" alt="Loading image 3" /></div>
          <div className="img"><img src="/images/a.webp" alt="Loading image 4" /></div>
        </div>

        <div className="preloader-copy">
          <p>藤壶 - 发现创意，分享灵感</p>
        </div>
      </div>

      <div className="preloader-header">
        <a href="#">藤壶 Barnacles</a>
      </div>
    </div>
  );
};
