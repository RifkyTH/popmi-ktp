import { Instansi } from "@/lib/sppd/instansi"

export function renderKopSurat(inst: Instansi, logoUrl: string = "/logo-lingga.png"): string {
  const emailLine = (inst.email || inst.website)
    ? `<div style="font-family:Arial, sans-serif;font-size:9pt;">Pos-el : ${inst.email || "-"} &nbsp;&nbsp; Laman : ${inst.website || "-"}</div>`
    : ""

  return `
  <table width="100%" style="font-family:Arial, sans-serif;border-collapse:collapse;margin-bottom:0;">
    <tr>
      <td width="85" style="vertical-align:middle;text-align:center;padding:0;">
        <img src="${logoUrl}" style="width:75px;height:auto;display:block;margin:0 auto;" alt="Logo Lingga" />
      </td>
      <td style="vertical-align:middle;text-align:center;padding:0 0 0 8px;">
        <div style="font-family:Arial, sans-serif;font-size:14pt;font-weight:normal;line-height:1.3;letter-spacing:0.5px;">${inst.pemerintah || "PEMERINTAH KABUPATEN LINGGA"}</div>
        <div style="font-family:Arial, sans-serif;font-size:20pt;font-weight:bold;line-height:1.2;letter-spacing:1px;">${inst.kecamatan || "KECAMATAN TEMIANG PESISIR"}</div>
        <div style="font-family:Arial, sans-serif;font-size:9pt;margin-top:2px;">${inst.alamat || "Jl. Datuk Kaya Wan Mohd. Amin, Tajur Biru"}</div>
        ${emailLine}
      </td>
    </tr>
  </table>
  <hr style="border:0;border-top:3px solid #000;margin:6px 0 1px 0;" />
  <hr style="border:0;border-top:1px solid #000;margin:0 0 14px 0;" />
  `
}
