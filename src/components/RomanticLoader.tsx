import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface RomanticLoaderProps {
  onComplete: () => void;
}

export const RomanticLoader: React.FC<RomanticLoaderProps> = ({ onComplete }) => {
  const [fillPercent, setFillPercent] = useState(0);

  useEffect(() => {
    // Check for ?autostart=1
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      onComplete();
      return;
    }

    const interval = window.setInterval(() => {
      setFillPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          window.setTimeout(onComplete, 350);
          return 100;
        }
        return prev + 6;
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      role="progressbar"
      aria-label="Loading romantic apology for Nisha"
      aria-valuenow={fillPercent}
      aria-valuemin={0}
      aria-valuemax={100}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F0E7] text-[#762E43] select-none transition-opacity duration-500"
    >
      <div className="relative flex flex-col items-center">
        {/* Heart Container with clipping fill */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          {/* Background outline heart */}
          <Heart className="w-20 h-20 text-[#E8D5C4] stroke-[1.5]" />

          {/* Filled Heart clipped by height */}
          <div
            className="absolute bottom-2 left-2 right-2 overflow-hidden flex items-end justify-center transition-all duration-75"
            style={{
              height: `${fillPercent}%`,
              maxHeight: '80px',
            }}
          >
            <Heart className="w-20 h-20 text-[#762E43] fill-current" />
          </div>
        </div>

        {/* Name and percentage */}
        <p className="font-serif-romantic text-xl font-bold mt-4 tracking-wide text-[#762E43]">
          For My Nisha ♡
        </p>
        <span className="font-handwritten text-lg text-[#C6A58A] mt-1">
          Unfolding something from the heart... {fillPercent}%
        </span>
      </div>
    </div>
  );
};
