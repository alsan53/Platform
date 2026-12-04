/**
 * Latar futuristik YUEVENT:
 * grid neon bercahaya + orbs ambient + noise halus. Fixed, non-interaktif.
 */
export function GridBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-950"
    >
      {/* Grid utama dengan mask radial */}
      <div className="cyber-grid absolute inset-0" />
      {/* Garis cakrawala bercahaya di atas */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-400/60 to-transparent" />
      {/* Orb ambient */}
      <div className="absolute -top-40 left-1/4 h-[480px] w-[480px] rounded-full bg-cyan-500/15 blur-[140px] animate-drift" />
      <div className="absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[140px] animate-drift-slow" />
      <div className="absolute bottom-0 -left-32 h-[360px] w-[360px] rounded-full bg-blue-600/10 blur-[120px] animate-drift" />
      {/* Noise */}
      <div className="noise-overlay absolute inset-0 opacity-[0.035]" />
      {/* Vignette bawah agar footer menyatu */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-slate-950 to-transparent" />
    </div>
  );
}