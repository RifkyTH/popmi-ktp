import { Instansi } from "@/lib/sppd/instansi"
import { formatTanggal, formatRp, toTerbilang } from "@/lib/sppd/format"
import { renderKopSurat } from "./kop"

export function renderPernyataanTidakMenginap(data: Record<string, any>, inst: Instansi): string {
  const tanggalStr = formatTanggal(data.tanggal)
  const tarif = Number(data.tarifHotel || 0)
  const malam = Number(data.jumlahMalam || 0)
  const total30 = Math.round(0.3 * tarif * malam)

  return `
  <div class="print-page" style="font-family:Arial, sans-serif;font-size:12pt;color:#000;">
    ${renderKopSurat(inst)}

    <div style="text-align:center;font-size:14pt;font-weight:bold;font-family:Arial, sans-serif;text-decoration:underline;margin:12px 0 6px;">
      SURAT PERNYATAAN TIDAK MENGINAP
    </div>
    <div style="text-align:center;font-family:Arial, sans-serif;font-size:11pt;margin-bottom:18px;">
      Nomor: ${data.nomor || "___"}/SP-TM/${data.tahunAnggaran || new Date().getFullYear()}
    </div>

    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:10px;">
      Yang bertanda tangan di bawah ini :
    </div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-bottom:12px;">
      <tr>
        <td style="width:150px;vertical-align:top;">Nama</td>
        <td style="width:12px;vertical-align:top;">:</td>
        <td style="vertical-align:top;"><strong>${data.pelaksanaNama || ""}</strong></td>
      </tr>
      <tr>
        <td style="vertical-align:top;">NIP</td>
        <td style="vertical-align:top;">:</td>
        <td style="vertical-align:top;">${data.pelaksanaNip || "-"}</td>
      </tr>
      <tr>
        <td style="vertical-align:top;">Pangkat / Gol</td>
        <td style="vertical-align:top;">:</td>
        <td style="vertical-align:top;">${data.pelaksanaPangkat || "-"} ${data.pelaksanaGol ? "/ " + data.pelaksanaGol : ""}</td>
      </tr>
      <tr>
        <td style="vertical-align:top;">Jabatan</td>
        <td style="vertical-align:top;">:</td>
        <td style="vertical-align:top;">${data.pelaksanaJabatan || ""}</td>
      </tr>
    </table>

    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;line-height:1.4;margin-bottom:10px;">
      Berdasarkan Surat Perintah Tugas Nomor: ${data.noSpt || "___/SPT/" + (data.tahunAnggaran || new Date().getFullYear())} tanggal ${formatTanggal(data.tanggalSpt || data.tanggal)}, dengan ini menyatakan dengan sesungguhnya bahwa dalam rangka pelaksanaan perjalanan dinas tersebut :
    </div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;line-height:1.4;margin-bottom:12px;">
      <tr>
        <td style="width:24px;vertical-align:top;">1.</td>
        <td style="text-align:justify;">
          Saya tidak menggunakan fasilitas hotel/penginapan pada saat melaksanakan perjalanan dinas di ${data.tujuan || "tempat tujuan"}.
        </td>
      </tr>
      <tr>
        <td style="vertical-align:top;padding-top:4px;">2.</td>
        <td style="text-align:justify;padding-top:4px;">
          Sehubungan dengan hal tersebut, kepada saya berhak diberikan biaya penginapan sebesar 30% (tiga puluh persen) dari tarif hotel standar yang berlaku, dengan rincian :
          <table style="width:100%;margin-top:6px;font-family:Arial, sans-serif;font-size:12pt;">
            <tr><td style="width:170px;">- Tarif Hotel Standar</td><td style="width:12px;">:</td><td>Rp. ${formatRp(tarif)} / malam</td></tr>
            <tr><td>- Jumlah Hari/Malam</td><td>:</td><td>${malam} Malam</td></tr>
            <tr><td>- Perhitungan 30%</td><td>:</td><td>30% x Rp. ${formatRp(tarif)} x ${malam} malam</td></tr>
            <tr><td>- <strong>Jumlah Hak Bayar</strong></td><td>:</td><td><strong>Rp. ${formatRp(total30)}</strong></td></tr>
            <tr><td>- Terbilang</td><td>:</td><td style="font-style:italic;">(${toTerbilang(total30)})</td></tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="vertical-align:top;padding-top:4px;">3.</td>
        <td style="text-align:justify;padding-top:4px;">
          Apabila di kemudian hari terbukti pernyataan ini tidak benar, saya bersedia mengembalikan uang tersebut ke Kas Daerah dan menerima sanksi sesuai dengan ketentuan peraturan perundang-undangan.
        </td>
      </tr>
    </table>

    <div style="font-family:Arial, sans-serif;font-size:12pt;text-align:justify;margin-bottom:16px;">
      Demikian surat pernyataan ini saya buat dengan sadar dan sesungguhnya untuk dapat dipergunakan sebagaimana mestinya.
    </div>

    <table style="width:100%;font-family:Arial, sans-serif;font-size:12pt;margin-top:20px;">
      <tr>
        <td style="width:50%;text-align:center;vertical-align:top;">
          Mengetahui / Menyetujui<br>
          Pengguna Anggaran / KPA<br><br><br><br><br>
          <strong><u>${data.paNama || inst.camat}</u></strong><br>
          NIP. ${data.paNip || inst.nipCamat}
        </td>
        <td style="width:50%;text-align:center;vertical-align:top;">
          Tajur Biru, ${tanggalStr}<br>
          Yang Membuat Pernyataan<br><br><br><br><br>
          <strong><u>${data.pelaksanaNama || ""}</u></strong><br>
          NIP. ${data.pelaksanaNip || ""}
        </td>
      </tr>
    </table>
  </div>
  `
}
