import React from 'react';

interface PapergoatMarkProps {
  className?: string;
}

/**
 * Fully flat geometric origami goat head mark.
 * No background shapes, circles, mountains, or glow effects.
 */
export function PapergoatMark({ className = 'w-10 h-10' }: PapergoatMarkProps) {
  return (
    <svg
      viewBox="0 0 120 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#121111" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
        {/* Left horn — faceted origami curve */}
        <polygon points="45,42 52,36 47,26 40,32" fill="#D4A472" />
        <polygon points="40,32 47,26 41,17 34,23" fill="#E6BC8D" />
        <polygon points="34,23 41,17 31,12 26,18" fill="#F0CCA2" />
        <polygon points="26,18 31,12 16,17" fill="#F6DFBF" />
        <polygon points="45,42 40,32 36,36 41,44" fill="#B57E4E" />
        <polygon points="40,32 34,23 30,27 36,36" fill="#C28B59" />
        <polygon points="34,23 26,18 23,21 30,27" fill="#D19A65" />

        {/* Right horn — mirrored */}
        <polygon points="75,42 68,36 73,26 80,32" fill="#D4A472" />
        <polygon points="80,32 73,26 79,17 86,23" fill="#E6BC8D" />
        <polygon points="86,23 79,17 89,12 94,18" fill="#F0CCA2" />
        <polygon points="94,18 89,12 104,17" fill="#F6DFBF" />
        <polygon points="75,42 80,32 84,36 79,44" fill="#B57E4E" />
        <polygon points="80,32 86,23 90,27 84,36" fill="#C28B59" />
        <polygon points="86,23 94,18 97,21 90,27" fill="#D19A65" />

        {/* Left ear */}
        <polygon points="41,44 17,37 37,49" fill="#F6ECDC" />
        <polygon points="17,37 25,50 37,49" fill="#DF6230" />
        <polygon points="25,50 37,49 40,54" fill="#CC935D" />

        {/* Right ear */}
        <polygon points="79,44 103,37 83,49" fill="#F6ECDC" />
        <polygon points="103,37 95,50 83,49" fill="#DF6230" />
        <polygon points="95,50 83,49 80,54" fill="#CC935D" />

        {/* Crown & forehead facets */}
        <polygon points="53,35 60,37 67,35 60,50" fill="#DF6230" />
        <polygon points="53,35 45,42 60,50" fill="#F6ECDC" />
        <polygon points="67,35 75,42 60,50" fill="#EFE0C6" />

        {/* Brow & temples */}
        <polygon points="45,42 60,50 52,58 41,51" fill="#E5B787" />
        <polygon points="75,42 60,50 68,58 79,51" fill="#DBAA76" />
        <polygon points="45,42 41,44 37,49 41,51" fill="#DF6230" />
        <polygon points="75,42 79,44 83,49 79,51" fill="#DF6230" />

        {/* Upper eye ridges */}
        <polygon points="41,51 52,58 45,62 39,56" fill="#F6ECDC" />
        <polygon points="79,51 68,58 75,62 81,56" fill="#EFE0C6" />

        {/* Geometric eyes */}
        <polygon points="41,55 47,57 46,61 41,60" fill="#231F1D" />
        <polygon points="43,57 45.5,58 44.5,59.5 42.5,59" fill="#E5B787" stroke="none" />
        <polygon points="79,55 73,57 74,61 79,60" fill="#231F1D" />
        <polygon points="77,57 74.5,58 75.5,59.5 77.5,59" fill="#E5B787" stroke="none" />

        {/* Cheeks — outer sand & inner burnt terracotta accent */}
        <polygon points="39,56 45,62 46,76 41,70" fill="#E2B482" />
        <polygon points="81,56 75,62 74,76 79,70" fill="#D7A573" />
        <polygon points="45,62 52,58 53,77 46,76" fill="#DF6230" />
        <polygon points="75,62 68,58 67,77 74,76" fill="#CD5526" />

        {/* Jaw taper */}
        <polygon points="46,76 53,77 49,84 44,80" fill="#CC935D" />
        <polygon points="74,76 67,77 71,84 76,80" fill="#C18955" />

        {/* Central nose bridge */}
        <polygon points="60,50 52,58 53,77 60,79" fill="#F7EFE0" />
        <polygon points="60,50 68,58 67,77 60,79" fill="#EFE3CD" />

        {/* Muzzle & nostrils */}
        <polygon points="53,77 60,79 60,87 50,86 49,80" fill="#F7EFE0" />
        <polygon points="67,77 60,79 60,87 70,86 71,80" fill="#F1E4CB" />
        <polygon points="54,81 60,84 66,81 60,87" fill="#A96E44" />

        {/* Chin */}
        <polygon points="50,86 60,89 70,86 66,94 54,94" fill="#E2B482" />

        {/* Origami goatee beard */}
        <polygon points="56,94 60,94 60,111" fill="#F0CCA2" />
        <polygon points="60,94 64,94 60,111" fill="#D8A370" />
        <polygon points="53,94 56,94 55,105" fill="#CC935D" />
        <polygon points="67,94 64,94 65,105" fill="#C18955" />
      </g>
    </svg>
  );
}

interface PapergoatLogoProps {
  compact?: boolean;
}

export function PapergoatLogo({ compact = false }: PapergoatLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0">
      <PapergoatMark className={compact ? 'w-7 h-7' : 'w-9 h-9 sm:w-10 sm:h-10'} />
      <span
        className={`font-display font-bold tracking-[0.14em] leading-none ${
          compact ? 'text-sm' : 'text-[1.06rem]'
        }`}
      >
        <span className="text-[#F4F1EC]">PAPER</span>
        <span className="text-[#D96838]">GOAT</span>
      </span>
    </span>
  );
}
