import { ReactNode, useId } from 'react';
import './ElectricBorderCard.css';
import { useElectricEffect } from '@/hooks/useElectricEffect';

export type ElectricVariant = 'silver' | 'gold' | 'blue' | 'purple';

interface ElectricBorderCardProps {
  children?: ReactNode;
  className?: string;
  width?: string;
  height?: string;
  variant?: ElectricVariant;
}

export default function ElectricBorderCard({ 
  children, 
  className = '',
  width = '350px',
  height = '500px',
  variant = 'silver'
}: ElectricBorderCardProps) {
  const filterId = useId().replace(/:/g, '');
  const { isElectricEnabled } = useElectricEffect();
  
  if (!isElectricEnabled) {
    // Simplified version without electric effect
    return (
      <div 
        className={`electric-card-container electric-${variant} ${className}`}
        style={{ width, height }}
      >
        <div className="electric-inner-container">
          <div className="electric-border-outer">
            <div 
              className="electric-main-card" 
              style={{ width, height }}
            ></div>
          </div>
        </div>
        <div className="electric-content-container">
          {children}
        </div>
      </div>
    );
  }
  
  return (
    <>
      <svg className="electric-svg-container">
        <defs>
          <filter id={`turbulent-displace-${filterId}`} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="1" />
            <feOffset in="noise1" dx="0" dy="0" result="offsetNoise1">
              <animate attributeName="dy" values="700; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="1" />
            <feOffset in="noise2" dx="0" dy="0" result="offsetNoise2">
              <animate attributeName="dy" values="0; -700" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="2" />
            <feOffset in="noise1" dx="0" dy="0" result="offsetNoise3">
              <animate attributeName="dx" values="490; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="2" />
            <feOffset in="noise2" dx="0" dy="0" result="offsetNoise4">
              <animate attributeName="dx" values="0; -490" dur="6s" repeatCount="indefinite" calcMode="linear" />
            </feOffset>

            <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
            <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
            <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />

            <feDisplacementMap
              in="SourceGraphic"
              in2="combinedNoise"
              scale="30"
              xChannelSelector="R"
              yChannelSelector="B"
            />
          </filter>
        </defs>
      </svg>

      <div className={`electric-card-container electric-${variant} ${className}`}>
        <div className="electric-inner-container">
          <div className="electric-border-outer">
            <div 
              className="electric-main-card" 
              style={{ 
                width, 
                height,
                filter: `url(#turbulent-displace-${filterId})`
              }}
            ></div>
          </div>
          <div className="electric-glow-layer-1"></div>
          <div className="electric-glow-layer-2"></div>
        </div>

        <div className="electric-overlay-1"></div>
        <div className="electric-overlay-2"></div>
        <div className="electric-background-glow"></div>

        <div className="electric-content-container">
          {children}
        </div>
      </div>
    </>
  );
}

// Sub-components for card content structure
ElectricBorderCard.Top = function Top({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return <div className={`electric-content-top ${className}`}>{children}</div>;
};

ElectricBorderCard.Bottom = function Bottom({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return <div className={`electric-content-bottom ${className}`}>{children}</div>;
};

ElectricBorderCard.Badge = function Badge({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return <div className={`electric-scrollbar-glass ${className}`}>{children}</div>;
};

ElectricBorderCard.Title = function Title({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return <p className={`electric-title ${className}`}>{children}</p>;
};

ElectricBorderCard.Description = function Description({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return <p className={`electric-description ${className}`}>{children}</p>;
};

ElectricBorderCard.Divider = function Divider({ className = '' }: { className?: string }) {
  return <hr className={`electric-divider ${className}`} />;
};
