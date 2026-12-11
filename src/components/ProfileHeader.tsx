import { useState } from 'react';
import { motion } from 'motion/react';

const AVATAR_SRC = '/assets/aistudio/Marcas_do_Grupo_Botica_rio_b4cd6988.png';

export function ProfileHeader() {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center w-full"
    >
      {/* Circular Avatar — 120px with luminous brand-color contour */}
      <div className="relative flex items-center justify-center mb-5">
        {/* Soft outer ambient halo */}
        <div
          aria-hidden="true"
          className="absolute -inset-2 rounded-full opacity-60 blur-md"
          style={{
            background:
              'linear-gradient(135deg, #D83292 0%, #981B32 35%, #59354E 60%, #00A878 100%)',
          }}
        />

        {/* Delicate luminous gradient ring */}
        <div
          className="relative w-[120px] h-[120px] rounded-full p-[2.5px] shadow-[0_10px_32px_rgba(216,50,146,0.35)]"
          style={{
            background:
              'linear-gradient(135deg, #D83292 0%, #981B32 32%, #59354E 58%, #006B63 80%, #00A878 100%)',
          }}
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-[#261021] ring-1 ring-white/25">
            {!imgError ? (
              <img
                src={AVATAR_SRC}
                alt="Revendedores Grupo Boticário — Marcas Oficiais"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover select-none"
                width={120}
                height={120}
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center text-white font-semibold text-sm tracking-wide"
                style={{
                  background:
                    'linear-gradient(135deg, #D83292 0%, #59354E 55%, #006B63 100%)',
                }}
              >
                Grupo Boticário
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Identity Title & City Highlight */}
      <div className="flex flex-col items-center">
        <p className="text-[15px] sm:text-base font-medium tracking-[0.03em] text-white/90">
          Espaço do Revendedor
        </p>

        <h2 className="mt-1 text-[23px] sm:text-[26px] font-bold tracking-[0.12em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
          RIO VERDE – GO
        </h2>

        {/* Architectural hairline accent */}
        <div
          aria-hidden="true"
          className="mt-3 h-px w-20 rounded-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(216,50,146,0.85) 35%, rgba(0,168,120,0.85) 65%, transparent 100%)',
          }}
        />
      </div>

      {/* Headline & Complementary Copy */}
      <div className="mt-5 space-y-2.5 px-1">
        <h1 className="text-[18px] sm:text-[19.5px] font-semibold leading-[1.35] text-white text-balance max-w-[390px] mx-auto">
          Transforme sua paixão por beleza em novas oportunidades.
        </h1>

        <p className="text-[13.5px] sm:text-[14px] font-normal leading-[1.6] text-white/80 max-w-[380px] mx-auto">
          Revenda as marcas que os brasileiros amam e construa novas possibilidades para o seu futuro.
        </p>
      </div>
    </motion.header>
  );
}
