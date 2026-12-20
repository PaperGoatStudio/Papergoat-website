import React, { useId } from 'react';
import type { ProjectArtworkId } from '../data/projects';

interface ProjectArtworkProps {
  artwork: ProjectArtworkId;
  className?: string;
}

/**
 * Project icons rendered with unique SVG gradient IDs per mount so cards and modals never collide.
 */
export function ProjectArtwork({ artwork, className = 'w-full h-full' }: ProjectArtworkProps) {
  const uid = useId().replace(/:/g, '');

  if (artwork === 'gutch') {
    const feltId = `gutch-felt-${uid}`;
    const goldId = `gutch-gold-${uid}`;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={feltId} cx="50%" cy="45%" r="65%">
            <stop offset="0%" stopColor="#145A3D" />
            <stop offset="100%" stopColor="#07281B" />
          </radialGradient>
          <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5C76B" />
            <stop offset="100%" stopColor="#D49428" />
          </linearGradient>
        </defs>
        <rect width="512" height="512" rx="96" fill={`url(#${feltId})`} />
        <rect
          x="28"
          y="28"
          width="456"
          height="456"
          rx="76"
          fill="none"
          stroke={`url(#${goldId})`}
          strokeWidth="6"
          strokeOpacity="0.45"
        />
        {/* Back card */}
        <g transform="translate(152 108) rotate(-10 100 140)">
          <rect
            x="0"
            y="0"
            width="200"
            height="280"
            rx="22"
            fill="#102C20"
            stroke={`url(#${goldId})`}
            strokeWidth="6"
          />
          <rect
            x="16"
            y="16"
            width="168"
            height="248"
            rx="14"
            fill="none"
            stroke={`url(#${goldId})`}
            strokeWidth="2"
            strokeOpacity="0.5"
          />
        </g>
        {/* Front card */}
        <g transform="translate(166 118) rotate(8 100 140)">
          <rect
            x="0"
            y="0"
            width="200"
            height="280"
            rx="22"
            fill="#FCFBF7"
            stroke="#E2DDD2"
            strokeWidth="3"
          />
          <text
            x="26"
            y="58"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="44"
            fill="#C81E2B"
          >
            K
          </text>
          <path
            d="M100 104 C84 82, 52 90, 52 118 C52 150, 100 182, 100 182 C100 182, 148 150, 148 118 C148 90, 116 82, 100 104 Z"
            fill="#C81E2B"
          />
          <text
            x="150"
            y="254"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="36"
            fill="#0B3B28"
          >
            G
          </text>
        </g>
      </svg>
    );
  }

  if (artwork === 'badgeclash') {
    const bgId = `bc-bg-${uid}`;
    const hexId = `bc-hex-${uid}`;
    const letterId = `bc-letter-${uid}`;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#171C24" />
            <stop offset="100%" stopColor="#0B0E13" />
          </linearGradient>
          <linearGradient id={hexId} x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="48%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id={letterId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="512" height="512" rx="112" fill={`url(#${bgId})`} />
        <rect
          x="6"
          y="6"
          width="500"
          height="500"
          rx="106"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.08"
          strokeWidth="4"
        />
        <path
          d="M 256 78 L 408 166 L 408 214 L 382 214 L 382 181 L 256 108 L 130 181 L 130 331 L 256 404 L 382 331 L 382 298 L 408 298 L 408 346 L 256 434 L 104 346 L 104 166 Z"
          fill={`url(#${hexId})`}
        />
        <path
          d="M 156 190 L 236 144 L 236 368 L 156 322 Z M 184 206 L 184 242 L 210 242 L 210 191 Z M 184 268 L 184 306 L 210 321 L 210 268 Z"
          fill={`url(#${letterId})`}
          fillRule="evenodd"
        />
        <path
          d="M 268 144 L 352 192 L 352 224 L 324 224 L 324 208 L 296 192 L 296 320 L 324 304 L 324 288 L 352 288 L 352 320 L 268 368 Z"
          fill={`url(#${letterId})`}
        />
        <polygon points="366,256 408,229 408,283" fill="#E63946" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" fill="#F5F3EE" />
      <rect x="12" y="21" width="5.5" height="5.5" fill="#DC2626" />
      <text
        x="20"
        y="27"
        fill="#09090B"
        fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
        fontSize="16"
        fontWeight="900"
        letterSpacing="-0.6"
      >
        GET
      </text>
      <text
        x="12"
        y="44"
        fill="#09090B"
        fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
        fontSize="15.5"
        fontWeight="900"
        letterSpacing="-0.6"
      >
        LEAKY
      </text>
      <rect x="12" y="48.5" width="40" height="3.2" fill="#09090B" />
    </svg>
  );
}
