import { Instansi } from "@/lib/sppd/instansi"
import { formatTanggal } from "@/lib/sppd/format"
import { renderKopSurat } from "./kop"

export const VERIFIKASI_CHECKLIST_DEFAULT = [
  "KWITANSI MANUAL PEMBAYARAN",
  "RINCIAN BIAYA PERJALANAN DINAS",
  "DAFTAR PENGELUARAN RIIL",
  "TIKET (BIAYA TRANSPORTASI)",
  "BIL HOTEL (BIAYA PENGINAPAN)",
  "SURAT KETERANGAN TIDAK MENGINAP DI HOTEL (JIKA MENGINAP DIRUMAH)",
  "BLANGKO SPD",
  "LAPORAN PERJALANAN DINAS (DILENGKAPI FOTO/ DOKUMENTASI DIRI DALAM KEGIATAN)",
  "SURAT PERINTAH TUGAS (SPT)",
  "NOTA DINAS",
  "UNDANGAN (JIKA ADA)",
]

export function renderLembarVerifikasi(data: Record<string, any>, inst: Instansi): string {
  const tanggalStr = formatTanggal(data.tanggal)
  const checklist = Array.isArray(data.checklist) ? data.checklist : []

  let rows = ""
  VERIFIKASI_CHECKLIST_DEFAULT.forEach((item, i) => {
    const checkItem = checklist[i] || {}
    const isSesuai = checkItem.status === "sesuai"
    const isTidak = checkItem.status === "tidak"
    const ket = checkItem.keterangan || ""

    rows += `
    <tr>
      <td style="border:1px solid #000;padding:5px;text-align:center;">${i + 1}</td>
      <td style="border:1px solid #000;padding:5px 8px;">${item}</td>
      <td style="border:1px solid #000;padding:5px;text-align:center;font-weight:bold;">${isSesuai ? "✓" : ""}</td>
      <td style="border:1px solid #000;padding:5px;text-align:center;font-weight:bold;">${isTidak ? "✓" : ""}</td>
      <td style="border:1px solid #000;padding:5px 8px;">${ket}</td>
    </tr>`
  })

  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:12pt;color:#000;">
    ${renderKopSurat(inst)}

    <div style="text-align:center;font-size:13pt;font-weight:bold;font-family:Arial, sans-serif;text-decoration:underline;margin:10px 0 4px;">
      LEMBAR VERIFIKASI PERTANGGUNGJAWABAN PERJALANAN DINAS
    </div>
    <div style="text-align:center;font-family:Arial, sans-serif;font-size:11pt;margin-bottom:14px;">
      Tahun Anggaran: ${data.tahunAnggaran || new Date().getFullYear()}
    </div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:11pt;margin-bottom:10px;">
      <tr>
        <td style="width:170px;padding:2px 0;">No. SPD</td>
        <td style="width:12px;">:</td>
        <td>${data.noSpd || "___"}</td>
      </tr>
      <tr>
        <td style="padding:2px 0;">Tanggal SPD</td>
        <td>:</td>
        <td>${formatTanggal(data.tanggalSpd)}</td>
      </tr>
      <tr>
        <td style="padding:2px 0;">Nama Pelaksana</td>
        <td>:</td>
        <td><strong>${data.pelaksanaNama || ""}</strong></td>
      </tr>
      <tr>
        <td style="padding:2px 0;">NIP Pelaksana</td>
        <td>:</td>
        <td>${data.pelaksanaNip || "-"}</td>
      </tr>
    </table>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:10.5pt;border-collapse:collapse;margin-bottom:14px;">
      <thead>
        <tr>
          <th style="border:1px solid #000;padding:6px;width:35px;text-align:center;">No.</th>
          <th style="border:1px solid #000;padding:6px 8px;text-align:center;">Kelengkapan Dokumen Pertanggungjawaban</th>
          <th style="border:1px solid #000;padding:6px;width:70px;text-align:center;">Sesuai</th>
          <th style="border:1px solid #000;padding:6px;width:90px;text-align:center;">Tidak Sesuai</th>
          <th style="border:1px solid #000;padding:6px 8px;width:150px;text-align:center;">Keterangan</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:11.5pt;margin-top:20px;">
      <tr>
        <td style="width:50%;"></td>
        <td style="width:50%;text-align:center;vertical-align:top;">
          Tajur Biru, ${tanggalStr}<br>
          Pejabat Penatausahaan Keuangan (PPK-PD)<br><br><br><br><br>
          <strong><u>${data.ppkNama || "SARI NASRIYANTI, AM.Keb"}</u></strong><br>
          NIP. ${data.ppkNip || "198611022010012013"}
        </td>
      </tr>
    </table>
  </div>
  `
}
