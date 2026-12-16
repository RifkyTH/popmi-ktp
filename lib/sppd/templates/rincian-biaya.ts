import { Instansi } from "@/lib/sppd/instansi"
import { formatRp, toTerbilang, formatTanggal, parseRp } from "@/lib/sppd/format"

export function renderRincianBiaya(data: Record<string, any>, inst: Instansi): string {
  const tanggalStr = formatTanggal(data.tanggal)
  const uangHarian = parseRp(data.uangHarian)
  const biayaTransportasi = parseRp(data.biayaTransportasi)
  const biayaPenginapan = parseRp(data.biayaPenginapan)
  const uangRepresentasi = parseRp(data.uangRepresentasi)
  const biayaTaksi = parseRp(data.biayaTaksi)

  const jumlah = uangHarian + biayaTransportasi + biayaPenginapan + uangRepresentasi + biayaTaksi
  const sudahDibayar = parseRp(data.sudahDibayar || jumlah)
  const sisa = jumlah - sudahDibayar

  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:12pt;color:#000;">
    <div style="text-align:center;font-size:12pt;font-weight:bold;font-family:Arial, sans-serif;margin:15px 0;">RINCIAN BIAYA PERJALANAN DINAS</div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-bottom:10px;">
      <tr>
        <td style="width:170px;">Lampiran SPD Nomor</td>
        <td style="width:14px;">:</td>
        <td>${data.noSpd || "___"}/SPD/${data.tahunAnggaran || new Date().getFullYear()}</td>
      </tr>
      <tr>
        <td>Tanggal</td>
        <td>:</td>
        <td>${tanggalStr}</td>
      </tr>
    </table>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;border-collapse:collapse;">
      <thead>
        <tr>
          <th style="border:1px solid #000;padding:6px 8px;text-align:center;width:40px;">No.</th>
          <th style="border:1px solid #000;padding:6px 8px;text-align:center;">PERINCIAN BIAYA</th>
          <th style="border:1px solid #000;padding:6px 8px;text-align:center;width:180px;">JUMLAH</th>
          <th style="border:1px solid #000;padding:6px 8px;text-align:center;width:160px;">KETERANGAN</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="border:1px solid #000;padding:5px 8px;text-align:center;">1.</td>
          <td style="border:1px solid #000;padding:5px 8px;">Uang Harian</td>
          <td style="border:1px solid #000;padding:5px 8px;"><div style="display:flex;justify-content:space-between;"><span>Rp.</span><span>${formatRp(uangHarian)}</span></div></td>
          <td style="border:1px solid #000;padding:5px 8px;text-align:center;">${data.ketHarian || "2 Hari"}</td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:5px 8px;text-align:center;">2.</td>
          <td style="border:1px solid #000;padding:5px 8px;">Biaya Transportasi</td>
          <td style="border:1px solid #000;padding:5px 8px;"><div style="display:flex;justify-content:space-between;"><span>Rp.</span><span>${formatRp(biayaTransportasi)}</span></div></td>
          <td style="border:1px solid #000;padding:5px 8px;text-align:center;">${data.ketTransportasi || "Ada Bukti"}</td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:5px 8px;text-align:center;">3.</td>
          <td style="border:1px solid #000;padding:5px 8px;">Biaya Penginapan</td>
          <td style="border:1px solid #000;padding:5px 8px;"><div style="display:flex;justify-content:space-between;"><span>Rp.</span><span>${formatRp(biayaPenginapan)}</span></div></td>
          <td style="border:1px solid #000;padding:5px 8px;text-align:center;">${data.ketPenginapan || "Ada Bukti"}</td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:5px 8px;text-align:center;">4.</td>
          <td style="border:1px solid #000;padding:5px 8px;">Uang Representasi</td>
          <td style="border:1px solid #000;padding:5px 8px;"><div style="display:flex;justify-content:space-between;"><span>Rp.</span><span>${formatRp(uangRepresentasi)}</span></div></td>
          <td style="border:1px solid #000;padding:5px 8px;"></td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:5px 8px;text-align:center;">5.</td>
          <td style="border:1px solid #000;padding:5px 8px;">Biaya Taksi</td>
          <td style="border:1px solid #000;padding:5px 8px;"><div style="display:flex;justify-content:space-between;"><span>Rp.</span><span>${formatRp(biayaTaksi)}</span></div></td>
          <td style="border:1px solid #000;padding:5px 8px;"></td>
        </tr>
        <tr>
          <td colspan="2" style="border:1px solid #000;padding:6px 8px;font-weight:bold;">JUMLAH</td>
          <td style="border:1px solid #000;padding:6px 8px;font-weight:bold;"><div style="display:flex;justify-content:space-between;"><span>Rp.</span><span>${formatRp(jumlah)}</span></div></td>
          <td style="border:1px solid #000;padding:6px 8px;"></td>
        </tr>
        <tr>
          <td colspan="4" style="border:1px solid #000;padding:6px 8px;">Terbilang : (${toTerbilang(jumlah)})</td>
        </tr>
      </tbody>
    </table>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-top:20px;">
      <tr>
        <td style="width:50%;text-align:left;vertical-align:top;padding-right:10px;">
          Telah Dibayarkan Sejumlah<br>
          Rp. ${formatRp(sudahDibayar)}<br><br>
          Bendahara Pengeluaran<br><br><br><br><br>
          <strong><u>${data.bendaharaNama || "KAHARUDDIN"}</u></strong><br>
          NIP. ${data.bendaharaNip || "196907082007011028"}
        </td>
        <td style="width:50%;text-align:left;vertical-align:top;padding-left:10px;">
          Tajur Biru, ${tanggalStr}<br>
          Telah Menerima Jumlah Uang Sebesar<br>
          Rp. ${formatRp(jumlah)}<br>
          Yang Menerima<br><br><br><br><br>
          <strong><u>${data.penerimaNama || ""}</u></strong><br>
          NIP. ${data.penerimaNip || ""}
        </td>
      </tr>
    </table>

    <hr style="border:0;border-top:2px solid #000;margin:16px 0;">
    
    <div style="text-align:center;font-family:Arial, sans-serif;font-size:12pt;font-weight:bold;margin-bottom:14px;">PERHITUNGAN SPD RAMPUNG</div>
    <table style="font-family:Arial, sans-serif;font-size:12pt;width:100%;margin:0;">
      <tr>
        <td style="width:250px;">Ditetapkan Sejumlah</td><td style="width:12px;">:</td>
        <td style="width:40px;">Rp.</td><td style="text-align:right;">${formatRp(jumlah)}</td>
      </tr>
      <tr>
        <td>Yang Telah Dibayarkan</td><td>:</td>
        <td>Rp.</td><td style="text-align:right;">${formatRp(sudahDibayar)}</td>
      </tr>
      <tr>
        <td>Sisa Kurang/Lebih</td><td>:</td>
        <td>Rp.</td><td style="text-align:right;">${formatRp(sisa < 0 ? -sisa : sisa)}</td>
      </tr>
    </table>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-top:20px;">
      <tr>
        <td style="width:50%;"></td>
        <td style="width:50%;text-align:center;vertical-align:top;">
          Mengetahui / Menyetujui<br>
          PENGGUNA ANGGARAN/PEJABAT<br>PEMBUAT KOMITMEN/ KUASA<br>PENGGUNA ANGGARAN<br><br><br><br><br>
          <strong><u>${data.paNama || inst.camat}</u></strong><br>
          NIP. ${data.paNip || inst.nipCamat}
        </td>
      </tr>
    </table>
    <hr style="border:0;border-top:2px solid #000;margin:24px 0 0 0;">
  </div>
  `
}
