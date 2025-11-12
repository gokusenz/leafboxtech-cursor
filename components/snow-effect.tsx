'use client';

import * as React from 'react';
import { useChristmasTheme } from './christmas-theme-provider';

export function SnowEffect() {
  const { isChristmasActive } = useChristmasTheme();
  const [snowflakes, setSnowflakes] = React.useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

  React.useEffect(() => {
    if (!isChristmasActive) {
      setSnowflakes([]);
      return;
    }

    // Create snowflakes
    const flakes = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 10,
    }));

    setSnowflakes(flakes);
  }, [isChristmasActive]);

  if (!isChristmasActive) {
    return null;
  }

  return (
    <div className="christmas-snow" aria-hidden="true">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="christmas-snowflake"
          style={{
            left: `${flake.left}%`,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
}

