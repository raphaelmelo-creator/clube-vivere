import React from 'react';

interface VivereBotanicalMotifProps {
  variant?: 'tree' | 'leaves' | 'icon';
  className?: string;
}

/**
 * Motivo botânico inspirado na iconografia oficial da marca Vivere:
 * o tronco estilizado da letra "r" com folhas de oliveira que se desprendem
 * suavemente para o alto e à direita, simbolizando vida e continuidade.
 */
const VivereBotanicalMotif: React.FC<VivereBotanicalMotifProps> = ({
  variant = 'tree',
  className = '',
}) => {
  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        {/* Stylized "r" trunk */}
        <path d="M23.5 58V34.5c0-3.2-1.1-5.2-3.4-6.3l1.6-3.1c3.4.5 5.8 2.2 6.8 5.2 1.8-3.4 4.8-5.3 9-5.3h1.8v6.2h-2.1c-4.5 0-6.9 2.5-6.9 7.6V58h-6.8z" />
        {/* Crown leaves above "r" */}
        <path d="M23.8 22.6c-4.2-2.6-6.2-6.8-5.1-11.2 4.3 1.2 7.5 4.4 8.2 9.1-.9 1.1-2 1.8-3.1 2.1z" />
        <path d="M29.6 20.5c-2.6-4.5-2.1-9.6 1.5-13.2 3.1 3.7 3.8 8.3 1.8 12.6-1.1.4-2.2.6-3.3.6z" />
        <path d="M16.2 26.2c-4.2-.6-7.7-3.1-9.4-6.9 4-.8 7.8.6 10.2 3.9-.1 1.1-.4 2.1-.8 3z" />
        {/* Drifting leaves to top-right */}
        <path d="M36.8 22.8c.4-4.2 3.1-7.4 7.2-8.4.9 4.1-1 8-4.7 9.6-.9-.2-1.8-.6-2.5-1.2z" />
        <path d="M44.8 18.2c.9-3.2 3.4-5.4 6.7-5.8.4 3.3-1.3 6.2-4.4 7.2-.9-.3-1.7-.8-2.3-1.4z" />
        <path d="M40.6 11.4c.5-2.7 2.4-4.6 5.1-5 .3 2.7-1.1 5-3.6 5.8-.6-.2-1.1-.4-1.5-.8z" />
        <path d="M51.6 13.8c1-2.1 2.9-3.4 5.2-3.5-.1 2.3-1.5 4.2-3.7 4.7-.6-.2-1.1-.6-1.5-1.2z" />
        <path d="M47.4 26.4c1.6-2.4 4.3-3.6 7.1-3.1-.7 2.8-2.8 4.8-5.6 5-.6-.5-1.1-1.1-1.5-1.9z" />
      </svg>
    );
  }

  if (variant === 'leaves') {
    return (
      <svg
        viewBox="0 0 260 220"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        {/* Organic olive leaves drifting upward-right */}
        <path d="M62 174c-18-16-24-41-15-64 23 7 40 26 43 50-9 7-19 12-28 14z" />
        <path d="M108 152c-11-24-5-51 15-68 18 19 22 45 10 68-8 2-17 2-25 0z" />
        <path d="M48 118c-20-6-36-21-42-41 21-4 41 6 52 24-2 6-5 12-10 17z" />
        <path d="M144 134c3-23 19-42 42-47 4 23-8 45-29 53-5-1-9-3-13-6z" />
        <path d="M126 74c2-18 14-33 32-38 4 18-6 36-22 43-4-1-7-3-10-5z" />
        <path d="M188 94c7-17 22-28 40-30 0 18-11 33-28 38-5-2-9-4-12-8z" />
        <path d="M174 44c5-12 16-20 29-21 0 13-8 24-20 27-4-1-7-3-9-6z" />
        <path d="M220 56c5-9 13-14 23-14-1 10-7 18-16 20-3-1-5-3-7-6z" />
        <path d="M168 172c12-13 30-19 47-14-6 17-21 28-38 28-4-4-7-9-9-14z" />
      </svg>
    );
  }

  /* Default: 'tree' — mirrors the iconic bottom-left tree & drifting leaves from the official Vivere PDF */
  return (
    <svg
      viewBox="0 0 380 340"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {/* Clean geometric trunk */}
      <rect x="82" y="216" width="26" height="124" rx="4" />

      {/* Central upright crown leaf */}
      <path d="M95 104c24 22 33 56 20 88-6 14-13 22-20 26-7-4-14-12-20-26-13-32-4-66 20-88z" />

      {/* Left balanced crown leaves */}
      <path d="M62 206c-28-6-50-26-56-54 28-6 55 8 69 32-3 9-7 16-13 22z" />
      <path d="M58 144c-24-18-36-47-29-76 28 8 49 30 55 58-8 8-17 14-26 18z" />

      {/* Right balanced crown leaves */}
      <path d="M128 206c28-6 50-26 56-54-28-6-55 8-69 32 3 9 7 16 13 22z" />
      <path d="M132 144c24-18 36-47 29-76-28 8-49 30-55 58 8 8 17 14 26 18z" />

      {/* Drifting leaves floating gracefully upward and to the right */}
      <path d="M174 96c2-24 18-45 42-51 5 24-7 48-28 57-6-1-10-3-14-6z" />
      <path d="M214 146c9-22 29-37 52-39 0 23-14 43-37 49-6-2-11-5-15-10z" />
      <path d="M242 74c8-18 24-30 43-31 0 19-12 35-30 40-5-2-10-5-13-9z" />
      <path d="M286 120c9-15 25-24 42-23-3 17-15 30-31 32-5-2-8-5-11-9z" />
      <path d="M312 64c7-11 18-17 31-16-2 12-10 21-22 23-4-2-7-4-9-7z" />
      <path d="M212 214c15-15 36-22 57-17-7 20-25 33-46 33-5-4-8-10-11-16z" />
      <path d="M342 94c5-7 13-11 22-10-1 8-7 14-15 15-3-1-5-3-7-5z" />
    </svg>
  );
};

export default VivereBotanicalMotif;
