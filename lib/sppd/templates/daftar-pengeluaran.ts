import { Instansi } from "@/lib/sppd/instansi"
import { formatRp, formatTanggal, parseRp } from "@/lib/sppd/format"
import { renderKopSurat } from "./kop"

export function renderDaftarPengeluaran(data: Record<string, any>, inst: Instansi): string {
  const tanggalStr = formatTanggal(data.tanggal)
  let rows = ""
  let total = 0

  const items = Array.isArray(data.items) ? data.items : []
  items.forEach((item: any, i: number) => {
    const jml = parseRp(item.jumlah)
    total += jml
    rows += `<tr>
      <td style="border:1px solid #000;padding:5px 8px;text-align:center;">${i + 1}.</td>
      <td style="border:1px solid #000;padding:5px 8px;">${item.uraian || ""}</td>
      <td style="border:1px solid #000;padding:5px 8px;text-align:right;">Rp. ${formatRp(jml)}</td>
      <td style="border:1px solid #000;padding:5px 8px;">${item.keterangan || ""}</td>
    </tr>`
  })

  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:12pt;color:#000;">
    ${renderKopSurat(inst)}

    <div style="text-align:center;font-size:14pt;font-weight:bold;font-family:Arial, sans-serif;text-decoration:underline;margin:10px 0;">DAFTAR PENGELUARAN RIIL</div>

    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:8px;">Yang bertanda tangan dibawah ini :</div>
    <table style="font-family:Arial, sans-serif;font-size:12pt;width:100%;margin-bottom:8px;">
      <tr>
        <td style="width:140px;vertical-align:top;">Nama</td>
        <td style="width:12px;vertical-align:top;">:</td>
        <td style="vertical-align:top;">${data.pelaksanaNama || ""}</td>
      </tr>
      <tr>
        <td style="vertical-align:top;">NIP</td>
        <td style="vertical-align:top;">:</td>
        <td style="vertical-align:top;">${data.pelaksanaNip || ""}</td>
      </tr>
      <tr>
        <td style="vertical-align:top;">Jabatan</td>
        <td style="vertical-align:top;">:</td>
        <td style="vertical-align:top;">${data.pelaksanaJabatan || ""}</td>
      </tr>
    </table>

    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:6px;">
      Berdasarkan Surat Perjalanan Dinas (SPD) Nomor : ${data.noSpd || "___"}/SPD/${data.tahunAnggaran || ""} Tanggal ${tanggalStr}.
    </div>
    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:6px;">Dengan ini menyatakan dengan sesungguhnya bahwa :</div>
    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:10px;">
      Biaya transportasi pegawai dan/atau biaya penginapan di bawah ini yang ada bukti pengeluaran dan/atau yang tidak dapat diperoleh bukti pengeluarannya, meliputi :
    </div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;border-collapse:collapse;">
      <thead>
        <tr>
          <th style="border:1px solid #000;padding:6px 8px;text-align:center;width:40px;">No.</th>
          <th style="border:1px solid #000;padding:6px 8px;text-align:center;">Uraian</th>
          <th style="border:1px solid #000;padding:6px 8px;text-align:center;width:160px;">Jumlah</th>
          <th style="border:1px solid #000;padding:6px 8px;text-align:center;width:160px;">Keterangan</th>
        </tr>
      </thead>
      <tbody>
        ${rows || `<tr><td colspan="4" style="border:1px solid #000;padding:8px;text-align:center;font-style:italic;">Belum ada item rincian</td></tr>`}
        <tr>
          <td colspan="2" style="border:1px solid #000;padding:6px 8px;text-align:center;font-weight:bold;">Jumlah</td>
          <td style="border:1px solid #000;padding:6px 8px;text-align:right;font-weight:bold;">Rp. ${formatRp(total)}</td>
          <td style="border:1px solid #000;padding:6px 8px;"></td>
        </tr>
      </tbody>
    </table>

    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-top:12px;">
      Jumlah uang tersebut pada angka 1 (satu) diatas benar-benar dikeluarkan untuk pelaksanaan Perjalanan Dinas dimaksud dan apabila di kemudian hari terdapat kelebihan atas pembayaran, kami bersedia menyetor kelebihan tersebut ke Kas Daerah.
    </div>
    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-top:8px;">
      Demikian pernyataan ini kami buat dengan sebenarnya, untuk dipergunakan sebagaimana mestinya.
    </div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-top:24px;">
      <tr>
        <td style="width:50%;text-align:center;vertical-align:top;">
          Mengetahui / Menyetujui<br>
          Pengguna Anggaran / Pejabat Pembuat Komitmen<br>
          / Kuasa Pengguna Anggaran<br><br><br><br><br>
          <strong><u>${data.paNama || inst.camat}</u></strong><br>
          NIP. ${data.paNip || inst.nipCamat}
        </td>
        <td style="width:50%;text-align:center;vertical-align:top;">
          Tajur Biru, ${tanggalStr}<br>
          Pelaksana SPD<br><br><br><br><br>
          <strong><u>${data.pelaksanaNama || ""}</u></strong><br>
          NIP. ${data.pelaksanaNip || ""}
        </td>
      </tr>
    </table>
  </div>
  `
}
