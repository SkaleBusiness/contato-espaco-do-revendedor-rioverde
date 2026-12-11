import { useState } from 'react';
import { motion } from 'motion/react';

const SKALE_LOGO_SRC = '/assets/aistudio/logomarca_skale_ef9afbc7.png';
const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';

export function SkaleSignature() {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
      className="w-full pt-2"
    >
      <a
        href={SKALE_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Gestão em Marketing por Skale Marketing — Acessar Instagram oficial da Skale Marketing"
        className="group relative flex items-center justify-between gap-3 sm:gap-4 w-full px-5 py-2.5 sm:py-3 rounded-2xl overflow-hidden backdrop-blur-xl border border-white/15 hover:border-white/30 shadow-[0_14px_36px_-14px_rgba(0,0,0,0.75)] transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        style={{
          background:
            'linear-gradient(120deg, rgba(32, 14, 30, 0.80) 0%, rgba(44, 21, 43, 0.74) 50%, rgba(12, 37, 36, 0.80) 100%)',
        }}
      >
        {/* Subtle luminous top border hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        {/* Left: Copy */}
        <div className="flex-1 min-w-0 text-left">
          <p className="text-[12px] sm:text-[12.5px] leading-[1.45] text-white/80 font-normal">
            Gestão em Marketing por{' '}
            <span className="font-semibold text-white group-hover:text-white transition-colors">
              Skale Marketing
            </span>
          </p>
        </div>

        {/* Center: Vertical thin elegant divider */}
        <div
          aria-hidden="true"
          className="w-px h-10 shrink-0 bg-gradient-to-b from-transparent via-white/35 to-transparent"
        />

        {/* Right: Official Skale Marketing Logo */}
        <div className="shrink-0 flex items-center justify-end">
          {!imgError ? (
            <img
              src={SKALE_LOGO_SRC}
              alt="Skale Marketing"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-[148px] sm:w-[172px] h-auto object-contain select-none transition-transform duration-200 group-hover:scale-[1.03]"
            />
          ) : (
            <span className="text-sm font-semibold tracking-wide text-white">
              Skale Marketing
            </span>
          )}
        </div>
      </a>
    </motion.footer>
  );
}
