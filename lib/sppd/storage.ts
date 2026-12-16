import { createClient } from "@/lib/supabase/client"
import { Pegawai, PEGAWAI_DEFAULT } from "./pegawai"
import { Instansi, INSTANSI_DEFAULT } from "./instansi"

export type DocumentType =
  | "spt"
  | "surat-tugas"
  | "kuitansi"
  | "rincian-biaya"
  | "daftar-pengeluaran"
  | "nota-dinas"
  | "pernyataan-tidak-menginap"
  | "lembar-verifikasi"

export interface AppDocument {
  id: string
  type: DocumentType
  label: string
  data: Record<string, any>
  createdAt: string
  createdBy: string
}

export const DOC_TYPE_META: Record<
  DocumentType,
  { title: string; subtitle: string; icon: string; path: string; badgeColor: string }
> = {
  spt: {
    title: "Surat Perintah Tugas",
    subtitle: "Surat Perintah Tugas (SPT) Perjalanan Dinas",
    icon: "FileText",
    path: "/internal/sppd/spt",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
  },
  "surat-tugas": {
    title: "Surat Tugas",
    subtitle: "Surat Tugas kedinasan luar daerah/lokal",
    icon: "ClipboardList",
    path: "/internal/sppd/surat-tugas",
    badgeColor: "bg-teal-100 text-teal-800 border-teal-300",
  },
  kuitansi: {
    title: "Kuitansi",
    subtitle: "Kuitansi pembayaran perjalanan dinas resmi",
    icon: "Receipt",
    path: "/internal/sppd/kuitansi",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
  },
  "rincian-biaya": {
    title: "Rincian Biaya",
    subtitle: "Rincian pengeluaran perjalanan dinas",
    icon: "Calculator",
    path: "/internal/sppd/rincian-biaya",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-300",
  },
  "daftar-pengeluaran": {
    title: "Daftar Pengeluaran Riil",
    subtitle: "Daftar bukti pengeluaran riil tanpa kuitansi resmi",
    icon: "ListChecks",
    path: "/internal/sppd/daftar-pengeluaran",
    badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-300",
  },
  "nota-dinas": {
    title: "Nota Dinas",
    subtitle: "Nota dinas internal antar-bagian kecamatan",
    icon: "Mail",
    path: "/internal/sppd/nota-dinas",
    badgeColor: "bg-sky-100 text-sky-800 border-sky-300",
  },
  "pernyataan-tidak-menginap": {
    title: "Surat Pernyataan",
    subtitle: "Pernyataan tidak menginap di hotel/penginapan",
    icon: "Home",
    path: "/internal/sppd/pernyataan",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-300",
  },
  "lembar-verifikasi": {
    title: "Lembar Verifikasi",
    subtitle: "Verifikasi kelengkapan pertanggungjawaban SPPD",
    icon: "CheckCircle2",
    path: "/internal/sppd/verifikasi",
    badgeColor: "bg-yellow-100 text-yellow-800 border-yellow-300",
  },
}

const STORAGE_KEY_DOCS = "etepi_documents"
const STORAGE_KEY_PEGAWAI = "etepi_pegawai"
const STORAGE_KEY_INSTANSI = "etepi_instansi"

export function getCurrentSppdOperatorName(): string {
  if (typeof document === "undefined") return "Staf"
  try {
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith("silat_session="))
    const rawValue = match ? decodeURIComponent(match.split("=").slice(1).join("=")) : undefined
    if (!rawValue) return "Staf"
    const binary = atob(rawValue)
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    const user = JSON.parse(new TextDecoder().decode(bytes)) as { nama?: string; username?: string }
    return user?.nama || user?.username || "Staf"
  } catch {
    return "Staf"
  }
}

export const StorageService = {
  // --- Pegawai ---
  getPegawai(): Pegawai[] {
    if (typeof window === "undefined") return PEGAWAI_DEFAULT
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PEGAWAI)
      if (!stored) {
        localStorage.setItem(STORAGE_KEY_PEGAWAI, JSON.stringify(PEGAWAI_DEFAULT))
        return PEGAWAI_DEFAULT
      }
      return JSON.parse(stored)
    } catch {
      return PEGAWAI_DEFAULT
    }
  },

  savePegawai(list: Pegawai[]) {
    if (typeof window === "undefined") return
    localStorage.setItem(STORAGE_KEY_PEGAWAI, JSON.stringify(list))
    try {
      const rawMaster = localStorage.getItem("popmi_kepegawaian_master")
      if (rawMaster) {
        const master = JSON.parse(rawMaster) as Array<Pegawai & { statusAktif?: string }>
        const nonaktif = master.filter(
          (p) => p.statusAktif === "Pensiun" || p.statusAktif === "Mutasi"
        )
        const updatedActive = list.map((p, idx) => {
          const existing = master.find((m) => (m.nip && m.nip === p.nip) || m.nama === p.nama)
          return {
            id: `peg_${p.nip || idx}`,
            statusKepegawaian: "PNS",
            unitKerja: "Pelayanan & Staf",
            sisaCuti: 12,
            statusAktif: "Aktif",
            ...existing,
            ...p,
          }
        })
        localStorage.setItem(
          "popmi_kepegawaian_master",
          JSON.stringify([...updatedActive, ...nonaktif])
        )
      }
    } catch {
      // ignore master sync fallback errors
    }
  },

  // --- Instansi ---
  getInstansi(): Instansi {
    if (typeof window === "undefined") return INSTANSI_DEFAULT
    try {
      const stored = localStorage.getItem(STORAGE_KEY_INSTANSI)
      if (!stored) {
        localStorage.setItem(STORAGE_KEY_INSTANSI, JSON.stringify(INSTANSI_DEFAULT))
        return INSTANSI_DEFAULT
      }
      return { ...INSTANSI_DEFAULT, ...JSON.parse(stored) }
    } catch {
      return INSTANSI_DEFAULT
    }
  },

  saveInstansi(data: Partial<Instansi>) {
    if (typeof window === "undefined") return
    const current = this.getInstansi()
    const merged = { ...current, ...data }
    localStorage.setItem(STORAGE_KEY_INSTANSI, JSON.stringify(merged))
  },

  // --- Documents ---
  getDocuments(): AppDocument[] {
    if (typeof window === "undefined") return []
    try {
      const stored = localStorage.getItem(STORAGE_KEY_DOCS)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  },

  getDocumentById(id: string): AppDocument | null {
    const all = this.getDocuments()
    return all.find((d) => d.id === id) || null
  },

  async saveDocument(doc: Omit<AppDocument, "id" | "createdAt"> & { id?: string }): Promise<string> {
    const id = doc.id || (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : "doc_" + Date.now())
    const newDoc: AppDocument = {
      ...doc,
      createdBy: doc.createdBy && doc.createdBy !== "Staf" ? doc.createdBy : getCurrentSppdOperatorName(),
      id,
      createdAt: new Date().toISOString(),
    }

    // 1. Local Storage save
    if (typeof window !== "undefined") {
      const current = this.getDocuments()
      const existingIdx = current.findIndex((d) => d.id === id)
      if (existingIdx >= 0) {
        current[existingIdx] = newDoc
      } else {
        current.unshift(newDoc)
      }
      localStorage.setItem(STORAGE_KEY_DOCS, JSON.stringify(current))
    }

    // 2. Async Supabase Sync (silent fallback)
    try {
      const supabase = createClient()
      await supabase.from("documents").upsert({
        id: newDoc.id,
        type: newDoc.type,
        label: newDoc.label,
        data: newDoc.data,
        created_at: newDoc.createdAt,
        created_by: newDoc.createdBy,
      })
    } catch {
      // ignore if optional remote documents table is unavailable
    }

    return id
  },

  async deleteDocument(id: string): Promise<void> {
    if (typeof window !== "undefined") {
      const current = this.getDocuments()
      const filtered = current.filter((d) => d.id !== id)
      localStorage.setItem(STORAGE_KEY_DOCS, JSON.stringify(filtered))
    }

    try {
      const supabase = createClient()
      await supabase.from("documents").delete().eq("id", id)
    } catch {
      // ignore if optional remote documents table is unavailable
    }
  },

  countByType(type: DocumentType): number {
    return this.getDocuments().filter((d) => d.type === type).length
  },
}
