import { Instansi } from "@/lib/sppd/instansi"
import { formatTanggal } from "@/lib/sppd/format"
import { renderKopSurat } from "./kop"

export function renderNotaDinas(data: Record<string, any>, inst: Instansi): string {
  const tanggalStr = formatTanggal(data.tanggal)

  let pegawaiRows = ""
  const personil = Array.isArray(data.personil) ? data.personil : []
  personil.forEach((p: any, idx: number) => {
    pegawaiRows += `
    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-bottom:12px;margin-top:6px;">
      <tr>
        <td style="width:25px;vertical-align:top;text-align:right;">${idx + 1}.</td>
        <td style="width:160px;vertical-align:top;padding-left:6px;white-space:nowrap;">Nama</td>
        <td style="width:12px;vertical-align:top;">:</td>
        <td><strong>${p.nama || ""}</strong></td>
      </tr>
      <tr>
        <td></td>
        <td style="vertical-align:top;padding-left:6px;white-space:nowrap;">NIP.</td>
        <td style="vertical-align:top;">:</td>
        <td>${p.nip || "-"}</td>
      </tr>
      <tr>
        <td></td>
        <td style="vertical-align:top;padding-left:6px;white-space:nowrap;">Pangkat/Gol.Ruang</td>
        <td style="vertical-align:top;">:</td>
        <td>${p.pangkat || "-"} ${p.gol ? "/ " + p.gol : ""}</td>
      </tr>
      <tr>
        <td></td>
        <td style="vertical-align:top;padding-left:6px;white-space:nowrap;">Jabatan</td>
        <td style="vertical-align:top;">:</td>
        <td>${p.jabatan || "-"}</td>
      </tr>
    </table>`
  })

  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:12pt;color:#000;">
    ${renderKopSurat(inst)}

    <div style="text-align:center;font-size:14pt;font-weight:bold;font-family:Arial, sans-serif;margin-bottom:18px;">
      <u>NOTA DINAS</u>
    </div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-bottom:8px;">
      <tr><td style="width:100px;vertical-align:top;">Yth.</td><td style="width:12px;vertical-align:top;">:</td><td style="vertical-align:top;">${data.kepada || "CAMAT TEMIANG PESISIR"}</td></tr>
      <tr><td style="vertical-align:top;">Dari</td><td style="vertical-align:top;">:</td><td style="vertical-align:top;">${data.dari || "Sekretaris Camat"}</td></tr>
      <tr><td style="vertical-align:top;">Tembusan</td><td style="vertical-align:top;">:</td><td style="vertical-align:top;">${data.tembusan || "-"}</td></tr>
      <tr><td style="vertical-align:top;">Tanggal</td><td style="vertical-align:top;">:</td><td style="vertical-align:top;">${tanggalStr}</td></tr>
      <tr><td style="vertical-align:top;">Nomor</td><td style="vertical-align:top;">:</td><td style="vertical-align:top;">800/ND/CMT-TP/${data.bulanRomawi || "___"}/${data.tahunAnggaran || new Date().getFullYear()}/${data.nomor || "____"}</td></tr>
      <tr><td style="vertical-align:top;">Sifat</td><td style="vertical-align:top;">:</td><td style="vertical-align:top;">${data.sifat || "Biasa"}</td></tr>
      <tr><td style="vertical-align:top;">Lampiran</td><td style="vertical-align:top;">:</td><td style="vertical-align:top;">${data.lampiran || "-"}</td></tr>
      <tr><td style="vertical-align:top;">Hal</td><td style="vertical-align:top;">:</td><td style="vertical-align:top;"><strong>${data.hal || ""}</strong></td></tr>
    </table>
    
    <div style="border-bottom: 2px solid black; margin-top: 8px; margin-bottom: 18px;"></div>

    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:8px;">Dengan hormat,</div>
    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:8px;text-indent:40px;">
      Berdasarkan Perihal ${data.kegiatan || data.hal || "Pelaksanaan Tugas Kedinasan"}, dengan ini disampaikan bahwa penting dan perlu untuk melaksanakan Kegiatan tersebut pada Tanggal ${formatTanggal(data.tanggalMulai)} s/d ${formatTanggal(data.tanggalSelesai)}.
    </div>
    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:12px;">
      Adapun Pegawai yang mengikuti Kegiatan adalah sebagai berikut :
    </div>

    <div style="margin-left:10px;">
      ${pegawaiRows || `<div style="font-style:italic;">Belum ada data pegawai</div>`}
    </div>

    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-top:14px;margin-bottom:40px;">
      Demikian disampaikan, mohon arahan dan pertimbangan Bapak selanjutnya.
    </div>
    
    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;">
      <tr>
        <td style="width:55%;"></td>
        <td style="width:45%;text-align:left;vertical-align:top;">
          <strong>SEKRETARIS CAMAT TEMIANG PESISIR</strong><br><br><br><br><br>
          <strong><u>${data.sekretarisNama || "JUBIR, S.Pd.SD"}</u></strong><br>
          NIP. ${data.sekretarisNip || "196902021999091001"}
        </td>
      </tr>
    </table>
  </div>
  `
}
