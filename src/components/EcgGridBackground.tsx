import React from 'react';

interface EcgGridBackgroundProps {
  idPrefix?: string;
  theme?: 'paper' | 'darkMonitor' | 'lightMonitor';
  width?: number | string;
  height?: number | string;
  className?: string;
  children?: React.ReactNode;
}

export const EcgGridBackground: React.FC<EcgGridBackgroundProps> = ({
  idPrefix = 'grid',
  theme = 'paper',
  width = '100%',
  height = '100%',
  className = '',
  children
}) => {
  // Grid colors based on theme
  const isPaper = theme === 'paper';
  const isDark = theme === 'darkMonitor';

  // Paper theme colors: standard pink/coral ECG graph paper
  const minorGridColor = isPaper
    ? 'rgba(235, 120, 130, 0.28)'
    : isDark
    ? 'rgba(30, 80, 50, 0.4)'
    : 'rgba(59, 130, 246, 0.15)';

  const majorGridColor = isPaper
    ? 'rgba(220, 80, 95, 0.55)'
    : isDark
    ? 'rgba(40, 160, 90, 0.65)'
    : 'rgba(59, 130, 246, 0.35)';

  const bgColor = isPaper
    ? '#fcf6f5'
    : isDark
    ? '#07100b'
    : '#f8fafc';

  const smallSquarePatternId = `${idPrefix}-small-grid`;
  const largeSquarePatternId = `${idPrefix}-large-grid`;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
      >
        <defs>
          {/* Small 1mm square pattern (represented as ~6px) */}
          <pattern
            id={smallSquarePatternId}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 6 0 L 0 0 0 6"
              fill="none"
              stroke={minorGridColor}
              strokeWidth="0.6"
            />
          </pattern>

          {/* Large 5mm square pattern (5 * 6px = 30px) */}
          <pattern
            id={largeSquarePatternId}
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <rect
              width="30"
              height="30"
              fill={`url(#${smallSquarePatternId})`}
            />
            <path
              d="M 30 0 L 0 0 0 30"
              fill="none"
              stroke={majorGridColor}
              strokeWidth="1.1"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill={`url(#${largeSquarePatternId})`} />
      </svg>
      {children}
    </div>
  );
};
