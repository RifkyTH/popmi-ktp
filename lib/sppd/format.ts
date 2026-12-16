export const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
]

export function formatRp(num: number | string | undefined | null): string {
  if (num === undefined || num === null || num === "") return ""
  const val = typeof num === "number" ? num : parseRp(num)
  return Number(val).toLocaleString("id-ID")
}

export function parseRp(str: string | number | undefined | null): number {
  if (!str) return 0
  if (typeof str === "number") return str
  return parseInt(String(str).replace(/\./g, "").replace(/,/g, "").replace(/[^0-9]/g, "")) || 0
}

export function terbilang(angka: number): string {
  const satuan = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh", "sebelas"]
  angka = Math.floor(angka)
  if (isNaN(angka)) return ""
  if (angka < 12) return satuan[angka]
  if (angka < 20) return satuan[angka - 10] + " belas"
  if (angka < 100) return satuan[Math.floor(angka / 10)] + " puluh" + (angka % 10 ? " " + satuan[angka % 10] : "")
  if (angka < 200) return "seratus" + (angka - 100 ? " " + terbilang(angka - 100) : "")
  if (angka < 1000) return satuan[Math.floor(angka / 100)] + " ratus" + (angka % 100 ? " " + terbilang(angka % 100) : "")
  if (angka < 2000) return "seribu" + (angka - 1000 ? " " + terbilang(angka - 1000) : "")
  if (angka < 1000000) return terbilang(Math.floor(angka / 1000)) + " ribu" + (angka % 1000 ? " " + terbilang(angka % 1000) : "")
  if (angka < 1000000000) return terbilang(Math.floor(angka / 1000000)) + " juta" + (angka % 1000000 ? " " + terbilang(angka % 1000000) : "")
  return terbilang(Math.floor(angka / 1000000000)) + " miliar" + (angka % 1000000000 ? " " + terbilang(angka % 1000000000) : "")
}

export function toTerbilang(angka: number | string | undefined | null): string {
  const val = typeof angka === "number" ? angka : parseRp(angka)
  if (!val || val === 0) return "Nol Rupiah"
  const result = terbilang(val) + " rupiah"
  return result.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.substring(1).toLowerCase())
}

export function formatTanggal(dateStr?: string | Date | null): string {
  if (!dateStr) return "_______________"
  const d = typeof dateStr === "string" ? new Date(dateStr) : dateStr
  if (isNaN(d.getTime())) return String(dateStr)
  return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`
}

export function getTodayStr(): string {
  const d = new Date()
  return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`
}

export function getTodayInput(): string {
  return new Date().toISOString().split("T")[0]
}
