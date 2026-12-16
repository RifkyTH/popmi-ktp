import Image from "next/image"
import { SongketBackdrop, TampukManggisMark } from "@/components/ui/melayu-ornaments"
import { cn } from "@/lib/utils"

export function LinggaLoader({
  variant = "section",
  label = "Menyiapkan ruang kerja",
  sublabel = "POPMI KTP · Temiang Pesisir",
}: {
  variant?: "fullscreen" | "section"
  label?: string
  sublabel?: string
}) {
  const isFullscreen = variant === "fullscreen"

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden select-none",
        isFullscreen ? "fixed inset-0 z-50 bg-[#FAF6EC]" : "min-h-[62vh] w-full py-12"
      )}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      {isFullscreen && (
        <>
          <SongketBackdrop className="absolute inset-0 opacity-60 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#13261C]/10 overflow-hidden">
            <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#D9A400] to-transparent animate-progress-glide" />
          </div>
        </>
      )}

      <div className="relative flex flex-col items-center gap-6 animate-fade-up">
        {/* Emblem Squircle dengan Halo Emas Bernapas & Filigri Tampuk Manggis */}
        <div className="relative flex items-center justify-center">
          {/* Cahaya aura emas yang bernapas perlahan */}
          <div
            className={cn(
              "absolute rounded-full bg-[#D9A400]/18 blur-2xl animate-halo-breathe pointer-events-none",
              isFullscreen ? "w-36 h-36" : "w-28 h-28"
            )}
            aria-hidden="true"
          />

          {/* Ornamen Tampuk Manggis berputar halus di belakang */}
          <TampukManggisMark
            className={cn(
              "absolute text-[#D9A400]/28 animate-orbit-slow pointer-events-none",
              isFullscreen ? "w-32 h-32" : "w-26 h-26"
            )}
          />

          {/* Cincin squircle halus */}
          <div
            className={cn(
              "relative rounded-[22px] bg-white/95 backdrop-blur-xl border border-[#13261C]/10 shadow-[0_20px_45px_-15px_rgba(19,38,28,0.22)] flex items-center justify-center animate-float-slow",
              isFullscreen ? "w-22 h-22 p-3" : "w-18 h-18 p-2.5"
            )}
          >
            <Image
              src="/logo-lingga.png"
              alt="Logo Kabupaten Lingga"
              width={isFullscreen ? 64 : 52}
              height={isFullscreen ? 64 : 52}
              className="w-full h-full object-contain"
              priority
            />
          </div>
        </div>

        {/* Tipografi & Garis Progres Halus */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="space-y-1">
            {isFullscreen ? (
              <>
                <p className="font-serif font-bold text-[#13261C] text-xl tracking-tight leading-none">
                  POPMI KTP
                </p>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8E6506] uppercase">
                  Kecamatan Temiang Pesisir
                </p>
              </>
            ) : (
              <>
                <p className="font-serif text-base font-bold text-[#13261C] tracking-tight">
                  {label}
                </p>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8E6506]/85">
                  {sublabel}
                </p>
              </>
            )}
          </div>

          {/* Indeterminate Fluid Hairline Beam */}
          <div
            className={cn(
              "h-[3px] rounded-full bg-[#13261C]/[0.08] overflow-hidden",
              isFullscreen ? "w-44" : "w-36"
            )}
          >
            <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#13261C]/30 via-[#D9A400] to-[#13261C] animate-progress-glide" />
          </div>
        </div>
      </div>

      {isFullscreen && (
        <p className="absolute bottom-8 text-[11px] font-serif text-[#4A3E31]/45 italic tracking-wide">
          &ldquo;Satu Sistem, Surat Tertib, Aduan Terpantau.&rdquo;
        </p>
      )}
    </div>
  )
}
