import { Instansi } from "@/lib/sppd/instansi"
import { formatTanggal, getTodayStr } from "@/lib/sppd/format"
import { renderKopSurat } from "@/lib/sppd/templates/kop"
import type { PegawaiDetail, PengajuanCuti, CatatanKgb } from "./storage"

export function renderDaftarNominatifPegawai(
  pegawaiList: PegawaiDetail[],
  inst: Instansi
): string {
  const rows = pegawaiList
    .map(
      (p, i) => `
      <tr>
        <td style="border:1px solid #000;padding:5px 6px;text-align:center;">${i + 1}</td>
        <td style="border:1px solid #000;padding:5px 6px;"><strong>${p.nama}</strong><br><span style="font-size:9pt;">NIP. ${p.nip || "-"}</span></td>
        <td style="border:1px solid #000;padding:5px 6px;">${p.pangkat || "-"} (${p.gol || "-"})</td>
        <td style="border:1px solid #000;padding:5px 6px;">${p.jabatan}</td>
        <td style="border:1px solid #000;padding:5px 6px;text-align:center;">${p.statusKepegawaian}</td>
        <td style="border:1px solid #000;padding:5px 6px;text-align:center;">${p.statusAktif}${p.tmtNonaktif ? `<br><span style="font-size:8pt;">TMT ${formatTanggal(p.tmtNonaktif)}</span>` : ""}</td>
      </tr>`
    )
    .join("")

  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:10.5pt;color:#000;">
    ${renderKopSurat(inst)}
    <div style="text-align:center;margin:10px 0 14px;">
      <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">DAFTAR NOMINATIF PEGAWAI</div>
      <div style="font-size:10.5pt;margin-top:2px;">KANTOR CAMAT TEMIANG PESISIR · KABUPATEN LINGGA</div>
    </div>

    <table style="width:100%;border-collapse:collapse;font-size:9.5pt;">
      <thead>
        <tr style="background:#f3f4f6;">
          <th style="border:1px solid #000;padding:6px;width:32px;">No</th>
          <th style="border:1px solid #000;padding:6px;text-align:left;">Nama / NIP</th>
          <th style="border:1px solid #000;padding:6px;text-align:left;">Pangkat / Gol</th>
          <th style="border:1px solid #000;padding:6px;text-align:left;">Jabatan</th>
          <th style="border:1px solid #000;padding:6px;width:65px;">Status</th>
          <th style="border:1px solid #000;padding:6px;width:75px;">Ket</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>

    <table style="width:100%;margin-top:24px;font-size:10.5pt;">
      <tr>
        <td style="width:55%;"></td>
        <td style="width:45%;text-align:left;">
          Tajur Biru, ${getTodayStr()}<br>
          <strong>CAMAT TEMIANG PESISIR</strong>
          <div style="height:64px;"></div>
          <strong><u>${inst.camat}</u></strong><br>
          ${inst.pangkatCamat}<br>
          NIP. ${inst.nipCamat}
        </td>
      </tr>
    </table>
  </div>`
}

export function renderSuratIzinCuti(cuti: PengajuanCuti, inst: Instansi): string {
  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:11.5pt;color:#000;line-height:1.5;">
    ${renderKopSurat(inst)}

    <div style="text-align:center;margin:10px 0 18px;">
      <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">SURAT IZIN ${cuti.jenisCuti.toUpperCase()}</div>
      <div style="font-size:11pt;margin-top:2px;">NOMOR: 850/CMT-TP/CUTI/${new Date(cuti.createdAt).getFullYear()}</div>
    </div>

    <p style="margin-bottom:12px;text-align:justify;">
      Diberikan izin <strong>${cuti.jenisCuti}</strong> kepada Pegawai pada Kantor Camat Temiang Pesisir, Kabupaten Lingga:
    </p>

    <table style="width:100%;margin-bottom:14px;font-size:11.5pt;">
      <tr><td style="width:175px;padding:3px 0;">Nama</td><td style="width:14px;">:</td><td><strong>${cuti.namaPegawai}</strong></td></tr>
      <tr><td style="padding:3px 0;">NIP</td><td>:</td><td>${cuti.nip || "-"}</td></tr>
      <tr><td style="padding:3px 0;">Pangkat / Golongan</td><td>:</td><td>${cuti.pangkatGol || "-"}</td></tr>
      <tr><td style="padding:3px 0;">Jabatan</td><td>:</td><td>${cuti.jabatan}</td></tr>
      <tr><td style="padding:3px 0;">Lama Izin / Cuti</td><td>:</td><td><strong>${cuti.jumlahHari} hari kerja</strong></td></tr>
      <tr><td style="padding:3px 0;">Terhitung Mulai</td><td>:</td><td>${formatTanggal(cuti.tanggalMulai)} s.d. ${formatTanggal(cuti.tanggalSelesai)}</td></tr>
      <tr><td style="padding:3px 0;vertical-align:top;">Keperluan / Alasan</td><td style="vertical-align:top;">:</td><td>${cuti.alasan || "-"}</td></tr>
      <tr><td style="padding:3px 0;vertical-align:top;">Alamat Selama Cuti</td><td style="vertical-align:top;">:</td><td>${cuti.alamatSelamaCuti || "Kecamatan Temiang Pesisir"}</td></tr>
    </table>

    <p style="margin-bottom:12px;text-align:justify;">
      Dengan ketentuan bahwa sebelum menjalankan ${cuti.jenisCuti.toLowerCase()}, wajib menyerahkan pekerjaan kepada atasan langsung dan setelah selesai wajib melaporkan diri serta bekerja kembali sebagaimana mestinya.
    </p>

    <p style="margin-bottom:24px;text-align:justify;">
      Demikian Surat Izin ini dibuat untuk dipergunakan sebagaimana mestinya.
    </p>

    <table style="width:100%;font-size:11.5pt;">
      <tr>
        <td style="width:52%;"></td>
        <td style="width:48%;text-align:left;">
          Ditetapkan di : Tajur Biru<br>
          Pada tanggal : ${getTodayStr()}<br>
          <strong>CAMAT TEMIANG PESISIR</strong>
          <div style="height:68px;"></div>
          <strong><u>${inst.camat}</u></strong><br>
          ${inst.pangkatCamat}<br>
          NIP. ${inst.nipCamat}
        </td>
      </tr>
    </table>
  </div>`
}

export function renderRekapKgb(list: CatatanKgb[], inst: Instansi): string {
  const rows = list
    .map(
      (item, i) => `
      <tr>
        <td style="border:1px solid #000;padding:5px 6px;text-align:center;">${i + 1}</td>
        <td style="border:1px solid #000;padding:5px 6px;"><strong>${item.namaPegawai}</strong><br><span style="font-size:9pt;">NIP. ${item.nip || "-"}</span></td>
        <td style="border:1px solid #000;padding:5px 6px;text-align:center;">${item.jenis}</td>
        <td style="border:1px solid #000;padding:5px 6px;">${item.golonganLama}</td>
        <td style="border:1px solid #000;padding:5px 6px;">${formatTanggal(item.jadwalBerikutnya)}</td>
        <td style="border:1px solid #000;padding:5px 6px;text-align:center;">${item.status}</td>
      </tr>`
    )
    .join("")

  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:10.5pt;color:#000;">
    ${renderKopSurat(inst)}
    <div style="text-align:center;margin:10px 0 14px;">
      <div style="font-size:13pt;font-weight:bold;text-decoration:underline;">PEMANTAUAN KENAIKAN PANGKAT &amp; GAJI BERKALA (KGB)</div>
      <div style="font-size:10.5pt;margin-top:2px;">KECAMATAN TEMIANG PESISIR · KABUPATEN LINGGA</div>
    </div>

    <table style="width:100%;border-collapse:collapse;font-size:9.5pt;">
      <thead>
        <tr style="background:#f3f4f6;">
          <th style="border:1px solid #000;padding:6px;width:32px;">No</th>
          <th style="border:1px solid #000;padding:6px;text-align:left;">Nama / NIP</th>
          <th style="border:1px solid #000;padding:6px;width:110px;">Jenis Usulan</th>
          <th style="border:1px solid #000;padding:6px;text-align:left;">Pangkat / Gol Saat Ini</th>
          <th style="border:1px solid #000;padding:6px;width:110px;">Jadwal TMT</th>
          <th style="border:1px solid #000;padding:6px;width:90px;">Status</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>`
}
