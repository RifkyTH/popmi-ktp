import React from "react"

/**
 * Papan Cantik / Lebah Bergantung — motif ukiran lisplang khas rumah adat Melayu Riau-Lingga.
 */
export function PapanCantikRibbon({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        className="w-full h-3.5 text-[#D9A400]"
        preserveAspectRatio="none"
        viewBox="0 0 1200 18"
        fill="none"
      >
        <defs>
          <pattern id="papan-cantik-pattern" width="24" height="18" patternUnits="userSpaceOnUse">
            {/* Tulang atas */}
            <rect x="0" y="0" width="24" height="2.5" fill="currentColor" fillOpacity="0.9" />
            {/* Gigi pucuk rebung / lebah bergantung */}
            <path d="M0 2.5 L12 16 L24 2.5 Z" fill="currentColor" fillOpacity="0.22" />
            <path d="M4 2.5 L12 12.5 L20 2.5" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.75" />
            <circle cx="12" cy="6.2" r="1.35" fill="currentColor" fillOpacity="0.85" />
            <circle cx="0" cy="4.5" r="0.9" fill="currentColor" fillOpacity="0.55" />
            <circle cx="24" cy="4.5" r="0.9" fill="currentColor" fillOpacity="0.55" />
          </pattern>
        </defs>
        <rect width="1200" height="18" fill="url(#papan-cantik-pattern)" />
      </svg>
    </div>
  )
}

/**
 * Songket Tampuk Manggis & Pucuk Rebung — tekstur tenun geometris halus di latar halaman.
 */
export function SongketBackdrop({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="songket-lingga" width="64" height="64" patternUnits="userSpaceOnUse">
            {/* Wajik tenun */}
            <path
              d="M32 4 L60 32 L32 60 L4 32 Z"
              fill="none"
              stroke="#2F4A3C"
              strokeWidth="0.75"
              strokeOpacity="0.065"
            />
            <path
              d="M32 14 L50 32 L32 50 L14 32 Z"
              fill="none"
              stroke="#B8860B"
              strokeWidth="0.75"
              strokeOpacity="0.08"
            />
            {/* Kelopak Tampuk Manggis di pusat */}
            <circle cx="32" cy="32" r="2.2" fill="#B8860B" fillOpacity="0.09" />
            <path
              d="M32 24 L34.5 29.5 L40 32 L34.5 34.5 L32 40 L29.5 34.5 L24 32 L29.5 29.5 Z"
              fill="none"
              stroke="#2F4A3C"
              strokeWidth="0.7"
              strokeOpacity="0.07"
            />
            {/* Simpul sudut */}
            <circle cx="0" cy="0" r="1.5" fill="#2F4A3C" fillOpacity="0.06" />
            <circle cx="64" cy="0" r="1.5" fill="#2F4A3C" fillOpacity="0.06" />
            <circle cx="0" cy="64" r="1.5" fill="#2F4A3C" fillOpacity="0.06" />
            <circle cx="64" cy="64" r="1.5" fill="#2F4A3C" fillOpacity="0.06" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#songket-lingga)" />
      </svg>
    </div>
  )
}

/**
 * Ornamen Bunga Tampuk Manggis (8 kelopak simetris Melayu) untuk aksen kartu & lencana.
 */
export function TampukManggisMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 3 L27.5 14.5 L38.8 9.2 L33.5 20.5 L45 24 L33.5 27.5 L38.8 38.8 L27.5 33.5 L24 45 L20.5 33.5 L9.2 38.8 L14.5 27.5 L3 24 L14.5 20.5 L9.2 9.2 L20.5 14.5 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.1"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.2" />
      <circle cx="24" cy="24" r="1.8" fill="currentColor" />
    </svg>
  )
}

/**
 * Garis pemisah Selembayung & Pucuk Rebung khas Balai Melayu.
 */
export function SelembayungDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D9A400]/60 to-[#D9A400]" />
      <svg viewBox="0 0 36 22" className="w-7 h-4 text-[#D9A400] shrink-0" fill="none">
        {/* Siluet silang Selembayung */}
        <path d="M10 19 L22 4 M26 19 L14 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M18 8 L22 13 L18 18 L14 13 Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="18" cy="13" r="1.5" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D9A400]/60 to-[#D9A400]" />
    </div>
  )
}

/**
 * Ombak Pesisir — siluet gelombang laut Temiang Pesisir yang bergerak lembut.
 */
export function OmbakPesisir() {
  return (
    <div className="relative w-full h-10 sm:h-14 overflow-hidden pointer-events-none select-none -mb-px" aria-hidden="true">
      {/* Gelombang belakang emas lembut */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-[108%] h-full animate-wave-drift-reverse text-[#D9A400]/20"
        fill="currentColor"
      >
        <path d="M0,48 C180,16 360,72 540,42 C720,12 900,68 1080,38 C1260,10 1350,52 1440,34 L1440,80 L0,80 Z" />
      </svg>
      {/* Gelombang tengah hijau balai */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-[108%] h-full animate-wave-drift text-[#1B3327]/25"
        fill="currentColor"
      >
        <path d="M0,36 C240,68 420,14 680,44 C940,74 1160,18 1440,46 L1440,80 L0,80 Z" />
      </svg>
      {/* Gelombang depan solid menyatu ke footer */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-full text-[#15281E]"
        fill="currentColor"
      >
        <path d="M0,56 C220,26 480,74 740,52 C1000,30 1220,70 1440,48 L1440,80 L0,80 Z" />
      </svg>
    </div>
  )
}
