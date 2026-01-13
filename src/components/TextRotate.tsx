import { useState, useEffect } from 'react';

interface TextRotateProps {
  words: string[];
  className?: string;
  interval?: number;
}

export function TextRotate({ words, className = '', interval = 3000 }: TextRotateProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const currentWord = words[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setIsAnimating(false);
      }, 500);
    }, interval);

    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className={`text-rotate-container inline-flex items-center justify-center overflow-hidden ${className}`}>
      <span className="sr-only">{currentWord}</span>
      <span aria-hidden="true" className="text-rotate-word flex overflow-hidden">
        {currentWord.split('').map((char, i) => (
          <span
            key={`${currentIndex}-${i}`}
            className="text-rotate-element inline-block"
            style={{
              animationName: isAnimating ? 'text-rotate-out' : 'text-rotate-in',
              animationDuration: '0.5s',
              animationTimingFunction: 'ease-in-out',
              animationFillMode: 'forwards',
              animationDelay: `${i * 30}ms`,
            }}
          >
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}

export default TextRotate;
