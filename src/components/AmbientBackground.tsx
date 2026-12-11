export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-[#170a15]"
    >
      {/* Base multi-stop gradient inspired by Grupo Boticário Resellers identity */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(148deg, #3a102b 0%, #241022 42%, #191826 68%, #072926 100%)',
        }}
      />

      {/* Top-left vibrant magenta & wine ambient glow */}
      <div
        className="animate-aurora-a absolute -top-[18%] -left-[22%] w-[78vw] max-w-[680px] aspect-square rounded-full opacity-55 blur-[95px]"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, #D83292 0%, #981B32 46%, transparent 76%)',
        }}
      />

      {/* Center sophisticated purple depth aura */}
      <div
        className="animate-aurora-c absolute top-[24%] left-1/2 -translate-x-1/2 w-[85vw] max-w-[740px] aspect-square rounded-full opacity-50 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, #59354E 0%, rgba(89, 53, 78, 0.35) 55%, transparent 78%)',
        }}
      />

      {/* Bottom-right emerald & petroleum teal ambient glow */}
      <div
        className="animate-aurora-b absolute -bottom-[20%] -right-[18%] w-[80vw] max-w-[700px] aspect-square rounded-full opacity-50 blur-[100px]"
        style={{
          background:
            'radial-gradient(circle at 55% 55%, #00A878 0%, #006B63 48%, transparent 78%)',
        }}
      />

      {/* Subtle top specular accent */}
      <div
        className="absolute top-0 inset-x-0 h-[320px] opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(216, 50, 146, 0.35), transparent 100%)',
        }}
      />

      {/* Architectural fine radial rings for subtle futuristic depth */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <radialGradient id="ringFade" cx="50%" cy="22%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g stroke="url(#ringFade)" fill="none" strokeWidth="1">
          <circle cx="50%" cy="18%" r="140" />
          <circle cx="50%" cy="18%" r="240" />
          <circle cx="50%" cy="18%" r="360" />
          <circle cx="50%" cy="18%" r="500" />
        </g>
      </svg>

      {/* Subtle vignette for contrast stability across all screens */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, transparent 35%, rgba(10, 5, 12, 0.48) 100%)',
        }}
      />
    </div>
  );
}
