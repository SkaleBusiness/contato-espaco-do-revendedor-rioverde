import { motion } from 'motion/react';
import { ArrowUpRight, MapPin, UserPlus } from 'lucide-react';

function WhatsAppIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.344a9.923 9.923 0 0 0 4.875 1.281c5.516 0 9.969-4.453 9.969-9.969C22 6.453 17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.438-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.344-1.766-.656-3.109-1.344-5.141-4.484-5.297-4.688-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.312.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.266.625.891 2.188.969 2.344.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.312.391-.453.531-.156.156-.312.328-.141.641.172.312.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.312.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.312.422-.266.703-.156.281.109 1.813.859 2.125 1.016.312.156.516.234.594.359.078.125.078.734-.172 1.438Z" />
    </svg>
  );
}

const LINKS = {
  reseller: 'https://revenda.boticario.com.br/',
  whatsapp:
    'https://wa.me/5564992145884?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20falar%20no%20Espa%C3%A7o%20do%20Revendedor%20de%20Rio%20Verde.',
  maps: 'https://www.google.com/maps?q=-17.794347763061523,-50.92244338989258&z=17&hl=pt-BR',
};

export function ActionButtons() {
  return (
    <nav aria-label="Ações principais" className="flex flex-col gap-3.5 w-full">
      {/* BOTÃO 01 — SEJA UM REVENDEDOR (Destaque principal de conversão) */}
      <motion.a
        href={LINKS.reseller}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Seja um revendedor — Comece sua jornada no universo da beleza"
        className="group relative flex items-center gap-4 w-full min-h-[82px] px-4 sm:px-5 py-4 rounded-2xl overflow-hidden border border-white/30 hover:border-white/50 shadow-[0_14px_34px_-10px_rgba(216,50,146,0.58)] hover:shadow-[0_18px_40px_-10px_rgba(216,50,146,0.75)] transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        style={{
          background:
            'linear-gradient(118deg, #D83292 0%, #B72462 48%, #981B32 82%, #722543 100%)',
        }}
      >
        {/* Inner top edge specular highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />

        {/* Ultra-discreet animated luminous sheen */}
        <span
          aria-hidden="true"
          className="animate-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Icon Box */}
        <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-white/18 border border-white/30 backdrop-blur-sm shrink-0 text-white shadow-inner transition-transform duration-200 group-hover:scale-105">
          <UserPlus className="w-[22px] h-[22px]" strokeWidth={2} aria-hidden="true" />
        </div>

        {/* Text */}
        <div className="relative z-10 flex-1 min-w-0 text-left">
          <span className="block text-[15.5px] sm:text-[16px] font-semibold text-white leading-tight tracking-[-0.01em]">
            Seja um revendedor
          </span>
          <span className="block mt-1 text-[12.5px] sm:text-[13px] font-normal text-white/90 leading-snug">
            Comece sua jornada no universo da beleza.
          </span>
        </div>

        {/* Redirection arrow */}
        <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/12 text-white/95 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white/20">
          <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
        </div>
      </motion.a>

      {/* BOTÃO 02 — WHATSAPP */}
      <motion.a
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Fale com nosso Espaço do Revendedor — Atendimento pelo WhatsApp"
        className="group relative flex items-center gap-4 w-full min-h-[80px] px-4 sm:px-5 py-4 rounded-2xl overflow-hidden backdrop-blur-xl border border-[#00A878]/40 hover:border-[#00A878]/75 shadow-[0_12px_30px_-12px_rgba(0,168,120,0.45)] hover:shadow-[0_16px_36px_-10px_rgba(0,168,120,0.6)] transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        style={{
          background:
            'linear-gradient(125deg, rgba(0, 107, 99, 0.78) 0%, rgba(0, 136, 111, 0.68) 55%, rgba(0, 168, 120, 0.58) 100%)',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#00A878]/70 to-transparent"
        />

        {/* WhatsApp Icon Box */}
        <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-white/14 border border-white/25 shrink-0 text-white transition-transform duration-200 group-hover:scale-105">
          <WhatsAppIcon className="w-6 h-6" />
        </div>

        {/* Text */}
        <div className="relative z-10 flex-1 min-w-0 text-left">
          <span className="block text-[15px] sm:text-[15.5px] font-semibold text-white leading-tight tracking-[-0.01em]">
            Fale com nosso Espaço do Revendedor
          </span>
          <span className="block mt-1 text-[12.5px] sm:text-[13px] font-normal text-white/85 leading-snug">
            Atendimento pelo WhatsApp.
          </span>
        </div>

        {/* Redirection arrow */}
        <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-white/90 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white/18">
          <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
        </div>
      </motion.a>

      {/* BOTÃO 03 — LOCALIZAÇÃO */}
      <motion.a
        href={LINKS.maps}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Conheça nosso Espaço do Revendedor — Veja nossa localização e trace sua rota"
        className="group relative flex items-center gap-4 w-full min-h-[80px] px-4 sm:px-5 py-4 rounded-2xl overflow-hidden bg-white/[0.08] hover:bg-white/[0.13] backdrop-blur-xl border border-[#D83292]/30 hover:border-[#D83292]/60 ring-1 ring-inset ring-white/10 shadow-[0_12px_30px_-12px_rgba(89,53,78,0.65)] hover:shadow-[0_16px_36px_-10px_rgba(216,50,146,0.32)] transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#D83292]/55 to-transparent"
        />

        {/* Location Icon Box */}
        <div
          className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl border border-white/20 shrink-0 text-white transition-transform duration-200 group-hover:scale-105"
          style={{
            background:
              'linear-gradient(135deg, rgba(216, 50, 146, 0.28) 0%, rgba(89, 53, 78, 0.52) 100%)',
          }}
        >
          <MapPin className="w-[22px] h-[22px]" strokeWidth={2} aria-hidden="true" />
        </div>

        {/* Text */}
        <div className="relative z-10 flex-1 min-w-0 text-left">
          <span className="block text-[15px] sm:text-[15.5px] font-semibold text-white leading-tight tracking-[-0.01em]">
            Conheça nosso Espaço do Revendedor
          </span>
          <span className="block mt-1 text-[12.5px] sm:text-[13px] font-normal text-white/80 leading-snug">
            Veja nossa localização e trace sua rota.
          </span>
        </div>

        {/* Redirection arrow */}
        <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/8 text-white/85 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white/16">
          <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
        </div>
      </motion.a>
    </nav>
  );
}
