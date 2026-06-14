/**
 * Póster atmosférico (solo CSS, sin WebGL). Se usa como:
 * - placeholder antes de montar la escena,
 * - estado de carga del chunk 3D,
 * - fallback si WebGL falla o no está disponible.
 */
export default function ShowroomPoster({
  title,
  subtitle,
  spinner = false,
}: {
  title: string;
  subtitle: string;
  spinner?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 70% 20%, rgba(199,168,103,0.12), transparent 55%), radial-gradient(80% 70% at 20% 100%, rgba(124,98,64,0.12), transparent 60%), #0b0a09",
        }}
      />
      <div className="relative flex flex-col items-center px-6 text-center">
        {spinner && (
          <span
            aria-hidden
            className="mb-6 h-7 w-7 animate-spin rounded-full border border-[#c7a867]/25 border-t-[#ddccab]"
          />
        )}
        <p className="font-[var(--font-fraunces)] text-lg text-[#ece7dc]">
          {title}
        </p>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#8a8278]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
