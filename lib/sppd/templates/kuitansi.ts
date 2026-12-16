import { Instansi } from "@/lib/sppd/instansi"
import { formatRp, toTerbilang, formatTanggal } from "@/lib/sppd/format"
import { renderKopSurat } from "./kop"

export function renderKuitansi(data: Record<string, any>, inst: Instansi): string {
  const tanggalStr = formatTanggal(data.tanggal)
  const total = Number(data.jumlahTotal || 0)

  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:12pt;color:#000;">
    ${renderKopSurat(inst)}

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-bottom:4px;">
      <tr>
        <td style="text-align:right;">Tahun Anggaran ${data.tahunAnggaran || new Date().getFullYear()}</td>
      </tr>
      <tr>
        <td>No. Kuitansi &nbsp;: &nbsp;${data.noKuitansi || ""}</td>
      </tr>
    </table>

    <div style="text-align:center;font-size:14pt;font-weight:bold;font-family:Arial, sans-serif;text-decoration:underline;margin:10px 0;">KUITANSI</div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;border-collapse:collapse;">
      <tr>
        <td style="width:170px;vertical-align:top;padding:4px 0;">Sudah terima dari</td>
        <td style="width:14px;vertical-align:top;padding:4px 0;">:</td>
        <td style="padding:4px 0;">Bendahara Pengeluaran / Bendahara Pengeluaran Pembantu</td>
      </tr>
      <tr>
        <td style="vertical-align:top;padding:4px 0;">Sebesar</td>
        <td style="vertical-align:top;padding:4px 0;">:</td>
        <td style="padding:4px 0;"><strong>Rp. ${formatRp(total)}</strong></td>
      </tr>
      <tr>
        <td style="vertical-align:top;padding:4px 0;">Terbilang</td>
        <td style="vertical-align:top;padding:4px 0;">:</td>
        <td style="padding:4px 0;font-style:italic;">${toTerbilang(total)}</td>
      </tr>
      <tr>
        <td style="vertical-align:top;padding:4px 0;">Untuk Pengeluaran</td>
        <td style="vertical-align:top;padding:4px 0;">:</td>
        <td style="padding:4px 0;text-align:justify;">
          Biaya Perjalanan dinas dalam rangka melaksanakan kegiatan ${data.kegiatanNama || "__________________"} dengan rincian :
          <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-top:6px;">
            <tr><td style="width:24px;">1.</td><td style="width:170px;">Uang Harian</td><td style="width:12px;">:</td><td><div style="display:flex;width:170px;justify-content:space-between;"><span>Rp.</span><span>${formatRp(data.uangHarian || 0)}</span></div></td></tr>
            <tr><td>2.</td><td>Biaya Transportasi</td><td>:</td><td><div style="display:flex;width:170px;justify-content:space-between;"><span>Rp.</span><span>${formatRp(data.biayaTransportasi || 0)}</span></div></td></tr>
            <tr><td>3.</td><td>Biaya Penginapan</td><td>:</td><td><div style="display:flex;width:170px;justify-content:space-between;"><span>Rp.</span><span>${formatRp(data.biayaPenginapan || 0)}</span></div></td></tr>
            <tr><td>4.</td><td>Uang Representasi</td><td>:</td><td><div style="display:flex;width:170px;justify-content:space-between;"><span>Rp.</span><span>${formatRp(data.uangRepresentasi || 0)}</span></div></td></tr>
            <tr><td>5.</td><td>Biaya Taksi</td><td>:</td><td><div style="display:flex;width:170px;justify-content:space-between;"><span>Rp.</span><span>${formatRp(data.biayaTaksi || 0)}</span></div></td></tr>
          </table>
        </td>
      </tr>
    </table>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-top:20px;">
      <tr>
        <td style="width:50%;"></td>
        <td style="width:50%;text-align:left;vertical-align:top;padding-left:40px;">
          Tajur Biru, ${tanggalStr}<br>
          Penerima<br><br><br><br><br>
          <strong><u>${data.penerimaNama || ""}</u></strong><br>
          NIP. ${data.penerimaNip || ""}
        </td>
      </tr>
    </table>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-top:24px;">
      <tr>
        <td style="width:50%;text-align:left;vertical-align:top;">
          Menyetujui<br>
          Pengguna Anggaran / Kuasa Pengguna<br>Anggaran<br><br><br><br><br>
          <strong><u>${data.paNama || inst.camat}</u></strong><br>
          NIP. ${data.paNip || inst.nipCamat}
        </td>
        <td style="width:50%;text-align:left;vertical-align:top;padding-left:40px;">
          <br>
          Bendahara Pengeluaran / Bendahara<br>Pengeluaran Pembantu<br><br><br><br><br>
          <strong><u>${data.bendaharaNama || "KAHARUDDIN"}</u></strong><br>
          NIP. ${data.bendaharaNip || "196907082007011028"}
        </td>
      </tr>
    </table>
    <hr style="border:0;border-top:2px solid #000;margin-top:20px;">
  </div>
  `
}
