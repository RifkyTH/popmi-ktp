import { Instansi } from "@/lib/sppd/instansi"
import { formatTanggal } from "@/lib/sppd/format"
import { renderKopSurat } from "./kop"

export function renderSPT(data: Record<string, any>, inst: Instansi, isSuratTugas = false): string {
  const tanggalStr = formatTanggal(data.tanggal)
  const title = isSuratTugas ? "SURAT TUGAS" : "SURAT PERINTAH TUGAS"
  const docCode = isSuratTugas ? "ST" : "SPT"

  let personilRows = ""
  const personil = Array.isArray(data.personil) ? data.personil : []
  personil.forEach((p: any, i: number) => {
    personilRows += `
    <tr>
      <td style="width:24px;vertical-align:top;padding:3px 0;">${i + 1}.</td>
      <td>
        <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;">
          <tr><td style="width:120px;">Nama</td><td style="width:12px;">:</td><td><strong>${p.nama || ""}</strong></td></tr>
          <tr><td>NIP</td><td>:</td><td>${p.nip || "-"}</td></tr>
          <tr><td>Pangkat/Gol.</td><td>:</td><td>${p.pangkat || "-"} ${p.gol ? "/ " + p.gol : ""}</td></tr>
          <tr><td>Jabatan</td><td>:</td><td>${p.jabatan || "-"}</td></tr>
        </table>
      </td>
    </tr>`
  })

  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:12pt;color:#000;">
    ${renderKopSurat(inst)}

    <div style="text-align:center;margin:8px 0 2px;">
      <span style="font-size:14pt;font-weight:bold;font-family:Arial, sans-serif;border-bottom:2px solid #000;padding-bottom:1px;display:inline-block;">${title}</span>
    </div>
    <div style="text-align:center;font-family:Arial, sans-serif;font-size:12pt;font-weight:bold;margin-bottom:16px;">
      NOMOR: ${data.nomor || "___"}/${docCode}/${data.tahunAnggaran || new Date().getFullYear()}
    </div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-bottom:16px;line-height:1.4;">
      <tr>
        <td style="width:65px;vertical-align:top;">Dasar</td>
        <td style="width:15px;vertical-align:top;">:</td>
        <td style="width:24px;vertical-align:top;">a.</td>
        <td style="vertical-align:top;text-align:justify;">Nomor DPPA/A.2/7.01.0.00.0.00.12.0000/001/${data.tahunAnggaran || ""} Tanggal ${data.tanggalDPPA || "__________________"}</td>
      </tr>
      <tr>
        <td></td>
        <td></td>
        <td style="vertical-align:top;">b.</td>
        <td style="vertical-align:top;text-align:justify;">Nota Dinas Nomor : 800/ND/CMT-TP/${data.bulanRomawi || "___"}/${data.tahunAnggaran || ""}/${data.nomorND || "____"}, Tanggal ${data.tanggalND ? formatTanggal(data.tanggalND) : tanggalStr}</td>
      </tr>
    </table>

    <div style="font-family:Arial, sans-serif;font-size:12pt;margin-bottom:8px;">CAMAT TEMIANG PESISIR, dengan ini Menugaskan :</div>
    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-bottom:12px;">
      ${personilRows || `<tr><td style="font-style:italic;">Belum ada personil yang dipilih</td></tr>`}
    </table>

    <div style="font-family:Arial, sans-serif;font-size:12pt;margin-bottom:4px;">Untuk Melaksanakan Tugas :</div>
    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-bottom:12px;">
      <tr>
        <td style="width:24px;vertical-align:top;">1.</td>
        <td>
          ${data.tugasNama || "Melaksanakan kegiatan kedinasan"}.
          <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-top:4px;">
            <tr><td style="width:110px;">Tanggal</td><td style="width:12px;">:</td><td>${formatTanggal(data.tanggalMulai)}</td></tr>
            <tr><td>s/d Tanggal</td><td>:</td><td>${formatTanggal(data.tanggalSelesai)}</td></tr>
            <tr><td style="vertical-align:top;">Tujuan</td><td style="vertical-align:top;">:</td><td style="text-align:justify;">${data.tujuan || ""}</td></tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="vertical-align:top;padding-top:4px;">2.</td>
        <td style="padding-top:4px;">Melaporkan hasil kepada Camat Temiang Pesisir Kabupaten Lingga.</td>
      </tr>
    </table>

    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:16px;">
      Demikian ${title} ini di buat untuk dapat dipergunakan sebagaimana mestinya.
    </div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;">
      <tr>
        <td style="width:55%;"></td>
        <td style="width:45%;">
          Ditetapkan di Tajur Biru<br>
          Pada Tanggal, ${tanggalStr}<br>
          <strong>CAMAT TEMIANG PESISIR</strong><br><br><br><br><br>
          <strong><u>${inst.camat}</u></strong><br>
          ${inst.pangkatCamat}<br>
          NIP. ${inst.nipCamat}
        </td>
      </tr>
    </table>
  </div>
  `
}
