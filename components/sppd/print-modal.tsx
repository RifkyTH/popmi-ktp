"use client"

import { useRef } from "react"
import { Printer, X } from "lucide-react"

interface PrintModalProps {
  isOpen: boolean
  onClose: () => void
  html: string
  title?: string
}

export function PrintModal({ isOpen, onClose, html, title = "Pratinjau Dokumen SPPD" }: PrintModalProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  if (!isOpen) return null

  const handlePrint = () => {
    if (!iframeRef.current) return
    const iframe = iframeRef.current
    iframe.contentWindow?.focus()
    iframe.contentWindow?.print()
  }

  const origin = typeof window !== "undefined" ? window.location.origin : ""
  const resolvedHtml = html.replace(/src="\/([^"]+)"/g, `src="${origin}/$1"`)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden border border-[#D9A400]/35">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#13261C] text-white flex items-center justify-between shrink-0 border-b border-[#D9A400]/30">
          <div className="flex items-center gap-2.5 min-w-0">
            <Printer className="w-5 h-5 text-[#D9A400] shrink-0" />
            <h3 className="font-serif font-bold text-sm md:text-base text-white tracking-wide truncate">
              {title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handlePrint}
              className="bg-[#D9A400] text-[#13261C] font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-[#E8C252] transition-colors shadow-xs cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              title="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Iframe Document Preview */}
        <div className="flex-1 bg-stone-100 p-2 sm:p-4 overflow-hidden">
          <iframe
            ref={iframeRef}
            srcDoc={`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #525659; font-family: Arial, sans-serif; font-size: 12pt; color: #000; margin: 0; padding: 20px 0; }
    .print-page {
      width: 210mm;
      min-height: 297mm;
      padding: 10mm 20mm 15mm 25mm;
      background: #fff;
      margin: 0 auto;
      box-shadow: 0 4px 15px rgba(0,0,0,0.3);
      page-break-after: always;
      word-break: break-word;
      overflow-wrap: break-word;
    }
    table { border-collapse: collapse; }
    @media print {
      body { margin: 0; padding: 0; background: #fff; }
      .print-page { padding: 10mm 20mm 15mm 25mm; margin: 0; box-shadow: none; }
    }
  </style>
</head>
<body>${resolvedHtml}</body>
</html>`}
            className="w-full h-full rounded-xl border border-stone-300 shadow-sm bg-stone-600"
            title={title}
          />
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 bg-[#FAF6EC] border-t border-[#D9A400]/25 flex items-center justify-between text-xs text-teks/70 shrink-0">
          <span>Format Kertas: <strong>A4 Portrait (Tata Naskah Dinas POPMI KTP)</strong></span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-stone-200 hover:bg-stone-300 text-stone-700 rounded-md transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}
