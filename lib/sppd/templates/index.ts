import { Instansi } from "@/lib/sppd/instansi"
import { DocumentType } from "@/lib/sppd/storage"
import { renderKuitansi } from "./kuitansi"
import { renderRincianBiaya } from "./rincian-biaya"
import { renderDaftarPengeluaran } from "./daftar-pengeluaran"
import { renderSPT } from "./spt"
import { renderNotaDinas } from "./nota-dinas"
import { renderPernyataanTidakMenginap } from "./pernyataan"
import { renderLembarVerifikasi } from "./lembar-verifikasi"

export {
  renderKuitansi,
  renderRincianBiaya,
  renderDaftarPengeluaran,
  renderSPT,
  renderNotaDinas,
  renderPernyataanTidakMenginap,
  renderLembarVerifikasi,
}

export function getPrintHtml(type: DocumentType, data: Record<string, any>, inst: Instansi): string {
  switch (type) {
    case "kuitansi":
      return renderKuitansi(data, inst)
    case "rincian-biaya":
      return renderRincianBiaya(data, inst)
    case "daftar-pengeluaran":
      return renderDaftarPengeluaran(data, inst)
    case "spt":
      return renderSPT(data, inst, false)
    case "surat-tugas":
      return renderSPT(data, inst, true)
    case "nota-dinas":
      return renderNotaDinas(data, inst)
    case "pernyataan-tidak-menginap":
      return renderPernyataanTidakMenginap(data, inst)
    case "lembar-verifikasi":
      return renderLembarVerifikasi(data, inst)
    default:
      return `<div style="padding:20px;font-family:Arial;">Dokumen tidak dikenali</div>`
  }
}
