import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Lock,
  Globe2,
  MapPin,
  FileSignature,
  Search,
  BarChart3,
  MessageSquarePlus,
  Compass,
  ShieldCheck,
} from "lucide-react"
import {
  PapanCantikRibbon,
  SongketBackdrop,
  TampukManggisMark,
  SelembayungDivider,
  OmbakPesisir,
} from "@/components/ui/melayu-ornaments"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF6EC] text-[#221A12] flex flex-col justify-between relative overflow-x-clip">
      {/* Tekstur Songket Melayu halus & pendaran cahaya hangat */}
      <SongketBackdrop className="absolute inset-0 opacity-90" />
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,rgba(217,164,0,0.11),transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(47,74,60,0.10),transparent_55%)]"
        aria-hidden="true"
      />

      {/* Top Institutional Ribbon + Papan Cantik Melayu */}
      <header className="relative z-10">
        <div className="bg-[#15281E] text-white py-2.5 px-4 sm:px-8 border-b border-[#D9A400]/25">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[10.5px] sm:text-[11px] tracking-[0.16em] uppercase font-semibold">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D9A400] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D9A400]" />
              </span>
              <span className="text-white/95">
                Pemerintah Kabupaten Lingga &nbsp;·&nbsp; Kecamatan Temiang Pesisir
              </span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#E8C252] tracking-[0.14em]">
              <Compass className="w-3.5 h-3.5" />
              Bunda Tanah Melayu · Kepulauan Riau
            </span>
          </div>
        </div>
        <PapanCantikRibbon />
      </header>

      {/* Main Editorial Gateway */}
      <main className="relative z-10 flex-1 flex items-center py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Kolom Kiri: Identitas Budaya Melayu, Semboyan & Pintasan */}
          <div className="lg:col-span-7 space-y-7">
            {/* Emblem + Identitas Kecamatan */}
            <div
              className="animate-fade-up flex items-center gap-4"
              style={{ animationDelay: "40ms" }}
            >
              <div className="relative shrink-0 animate-float-slow">
                <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-br from-[#D9A400]/35 via-transparent to-[#2F4A3C]/25 blur-xs" />
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/95 border border-[#D9A400]/45 shadow-md flex items-center justify-center p-2">
                  <Image
                    src="/logo-lingga.png"
                    alt="Lambang Kabupaten Lingga"
                    width={72}
                    height={72}
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8E6506]">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#D9A400]" />
                  Portal Layanan Terpadu Pesisir
                </div>
                <SelembayungDivider className="max-w-xs" />
                <p className="text-xs font-medium text-[#2F4A3C]/75">
                  Sekretariat Camat Temiang Pesisir · Desa Tajur Biru
                </p>
              </div>
            </div>

            {/* Judul Utama */}
            <div
              className="animate-fade-up space-y-3"
              style={{ animationDelay: "120ms" }}
            >
              <h1 className="font-serif font-bold text-4xl sm:text-6xl lg:text-[4.15rem] leading-[1.03] tracking-tight text-[#15281E]">
                POPMI{" "}
                <span className="relative inline-block text-[#2F4A3C]">
                  KTP
                  <span
                    className="absolute left-0 -bottom-1 right-0 h-1.5 rounded-full bg-gradient-to-r from-[#D9A400] via-[#E8C252] to-transparent"
                    aria-hidden="true"
                  />
                </span>
              </h1>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#8E6506] leading-relaxed">
                Posko Pengaduan Masyarakat &amp; Informasi Kecamatan Temiang Pesisir
              </p>
              <p className="text-sm sm:text-base text-[#3E3327]/85 max-w-xl leading-relaxed pt-1">
                Menghubungkan suara warga pesisir dengan tata kelola pemerintahan
                kecamatan yang sigap, tertib administrasi, dan transparan di seluruh
                wilayah kepulauan binaan.
              </p>
            </div>

            {/* Semboyan dengan Bingkai Melayu */}
            <div
              className="animate-fade-up group relative bg-white/80 backdrop-blur-xs border border-[#D9A400]/35 border-l-4 border-l-[#D9A400] rounded-2xl px-5 py-4 shadow-xs max-w-xl transition-all duration-300 hover:shadow-md hover:bg-white"
              style={{ animationDelay: "200ms" }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8E6506] mb-1">
                    Marwah Pelayanan
                  </span>
                  <p className="font-serif italic text-base sm:text-lg font-semibold text-[#15281E]">
                    &ldquo;Satu Sistem, Surat Tertib, Aduan Terpantau.&rdquo;
                  </p>
                </div>
                <TampukManggisMark className="w-9 h-9 text-[#D9A400]/65 shrink-0 transition-transform duration-700 group-hover:rotate-45 group-hover:text-[#D9A400]" />
              </div>
            </div>

            {/* Wilayah Binaan & Pintasan Cepat */}
            <div
              className="animate-fade-up space-y-4 pt-1"
              style={{ animationDelay: "280ms" }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#2F4A3C]/70 mr-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D9A400]" />
                  Wilayah Binaan:
                </span>
                {[
                  { nama: "Tajur Biru", ket: "Ibu Kota" },
                  { nama: "Temiang", ket: "" },
                  { nama: "Pulau Batang", ket: "" },
                ].map((desa) => (
                  <span
                    key={desa.nama}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#2F4A3C]/8 text-[#15281E] border border-[#2F4A3C]/15"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9A400]" />
                    Desa {desa.nama}
                    {desa.ket && (
                      <span className="text-[10px] text-[#8E6506] font-bold">
                        ({desa.ket})
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Link
                  href="/publik/pengaduan/buat"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-[#2F4A3C]/20 text-[#15281E] hover:border-[#D9A400] hover:-translate-y-0.5 shadow-2xs transition-all"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5 text-[#D9A400]" />
                  Kirim Aduan
                </Link>
                <Link
                  href="/publik/pengaduan/cek"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-[#2F4A3C]/20 text-[#15281E] hover:border-[#D9A400] hover:-translate-y-0.5 shadow-2xs transition-all"
                >
                  <Search className="w-3.5 h-3.5 text-[#2F4A3C]" />
                  Lacak Tiket
                </Link>
                <Link
                  href="/publik/peta"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-[#2F4A3C]/20 text-[#15281E] hover:border-[#D9A400] hover:-translate-y-0.5 shadow-2xs transition-all"
                >
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  Peta Sebaran
                </Link>
                <Link
                  href="/publik/transparansi"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-[#2F4A3C]/20 text-[#15281E] hover:border-[#D9A400] hover:-translate-y-0.5 shadow-2xs transition-all"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#8E6506]" />
                  Transparansi
                </Link>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Dua Gerbang Portal yang Kontras & Berkarakter */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Gerbang 1: Portal Publik (Gading & Emas Songket) */}
            <Link
              href="/publik"
              style={{ animationDelay: "180ms" }}
              className="animate-fade-up group relative bg-white rounded-3xl border border-[#D9A400]/45 hover:border-[#D9A400] p-6 sm:p-7 shadow-[0_12px_36px_-18px_rgba(47,74,60,0.28)] hover:shadow-[0_20px_48px_-16px_rgba(217,164,0,0.38)] hover:-translate-y-1 transition-all duration-300 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A400]"
            >
              {/* Kilau Benang Emas di Atas */}
              <div className="absolute inset-x-0 top-0 h-1 bg-[#D9A400]/25 overflow-hidden">
                <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#D9A400] to-transparent animate-gold-sweep" />
              </div>

              {/* Ornamen sudut Tampuk Manggis */}
              <TampukManggisMark className="w-24 h-24 text-[#D9A400]/12 absolute -right-5 -top-5 transition-transform duration-700 group-hover:rotate-45 group-hover:scale-110" />

              <div className="relative space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FAF6EC] text-[#8E6506] border border-[#D9A400]/40">
                    <Globe2 className="w-3.5 h-3.5 text-[#D9A400]" />
                    Akses Masyarakat
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/70">
                    Terbuka · Tanpa Login
                  </span>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#15281E] group-hover:text-[#2F4A3C] transition-colors">
                    Posko Pengaduan &amp; Informasi
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#4C4033]/80 leading-relaxed mt-1.5">
                    Sampaikan aduan infrastruktur, lingkungan, dan layanan publik lengkap
                    dengan foto, titik lokasi GPS, serta pantau tindak lanjutnya secara langsung.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {[
                    "Laporan Foto & GPS",
                    "Lacak Status Tiket",
                    "Peta Sebaran Desa",
                    "Berita & Transparansi",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#2B2117]/80 bg-[#FAF6EC]/90 px-2.5 py-1.5 rounded-lg border border-[#D9A400]/20"
                    >
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#D9A400] shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#D9A400]/20 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#15281E] group-hover:text-[#8E6506] transition-colors">
                    Buka Portal Publik
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#15281E] text-white flex items-center justify-center group-hover:bg-[#D9A400] group-hover:text-[#15281E] transition-all duration-300 shadow-xs">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Gerbang 2: Portal Internal Aparatur (Balai Hijau Melayu Gelap) */}
            <Link
              href="/internal/login"
              style={{ animationDelay: "300ms" }}
              className="animate-fade-up group relative rounded-3xl bg-gradient-to-br from-[#162D22] via-[#1C382A] to-[#112219] text-white border border-[#D9A400]/35 hover:border-[#D9A400]/80 p-6 sm:p-7 shadow-[0_18px_42px_-16px_rgba(21,40,30,0.6)] hover:-translate-y-1 transition-all duration-300 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A400]"
            >
              {/* Motif Tampuk Manggis Emas samar */}
              <TampukManggisMark className="w-28 h-28 text-[#D9A400]/12 absolute -right-6 -bottom-6 transition-transform duration-700 group-hover:rotate-45 group-hover:scale-110" />

              <div className="relative space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 text-[#E8C252] border border-[#D9A400]/35">
                    <Lock className="w-3.5 h-3.5 text-[#D9A400]" />
                    Akses Internal Aparatur
                  </span>
                  <span className="text-[11px] font-medium text-white/70">
                    Staf &amp; Pejabat ASN
                  </span>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                    Administrasi Surat &amp; Arsip
                  </h2>
                  <p className="text-xs sm:text-[13px] text-white/75 leading-relaxed mt-1.5">
                    Sistem SILAT-TP untuk penerbitan surat rekomendasi, disposisi aduan,
                    verifikasi berjenjang, dan pengesahan tanda tangan elektronik Camat.
                  </p>
                </div>

                {/* Alur Kerja Ringkas */}
                <div className="flex items-center justify-between gap-1.5 pt-1 text-[11px] font-semibold">
                  <span className="flex-1 text-center py-1.5 px-2 rounded-lg bg-white/8 border border-white/12 text-white/90">
                    Konseptor
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D9A400] shrink-0" />
                  <span className="flex-1 text-center py-1.5 px-2 rounded-lg bg-white/8 border border-white/12 text-white/90">
                    Verifikator
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D9A400] shrink-0" />
                  <span className="flex-1 text-center py-1.5 px-2 rounded-lg bg-[#D9A400]/20 border border-[#D9A400]/45 text-[#F6EACB] inline-flex items-center justify-center gap-1">
                    <FileSignature className="w-3 h-3" />
                    Camat
                  </span>
                </div>

                <div className="pt-3 border-t border-white/12 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E8C252]">
                    <ShieldCheck className="w-4 h-4" />
                    Masuk Sistem Internal
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#D9A400] text-[#15281E] flex items-center justify-center group-hover:bg-[#E8C252] transition-all duration-300 shadow-xs">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* Ombak Pesisir & Footer Melayu */}
      <div className="relative z-10 mt-4">
        <OmbakPesisir />
        <footer className="bg-[#15281E] text-white/80 py-5 px-4 sm:px-8 border-t border-[#D9A400]/20">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <span className="text-center sm:text-left">
              Gedung Sekretariat Kantor Camat Temiang Pesisir · Desa Tajur Biru, Kabupaten Lingga
            </span>
            <span className="text-[#E8C252]/90 font-medium">
              © {new Date().getFullYear()} POPMI KTP Lingga
            </span>
          </div>
        </footer>
      </div>
    </div>
  )
}
