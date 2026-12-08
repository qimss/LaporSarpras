import { useState } from 'react';

interface PhotoPreviewModalProps {
  fotoUrl?: string | null;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

/**
 * Menampilkan thumbnail atau tombol preview foto laporan beserta modal lightbox
 * agar admin dapat memeriksa bukti fisik kerusakan secara jelas.
 */
export function PhotoPreviewButton({
  fotoUrl,
  title = 'Bukti Foto Kerusakan',
  subtitle,
  compact = false,
}: PhotoPreviewModalProps) {
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!fotoUrl) {
    return (
      <span className="text-[11px] text-[#8A9692] italic">Tanpa foto</span>
    );
  }

  return (
    <>
      {compact ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-[6px] bg-[#EDF7F4] text-[#0F6B5C] border border-[#0F6B5C]/25 hover:bg-[#DDEFEA] transition-colors cursor-pointer"
          title="Klik untuk melihat foto laporan"
        >
          <span>📷</span>
          <span>Lihat Foto</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative w-full h-[140px] rounded-[10px] overflow-hidden border border-[#DCE1DC] bg-[#F5F6F2] mb-2.5 text-left cursor-pointer"
          title="Klik untuk memperbesar foto"
        >
          {!imgError ? (
            <img
              src={fotoUrl}
              alt={title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-xs text-[#8A9692] gap-1">
              <span>🖼️</span>
              <span>Foto tidak tersedia di server</span>
            </div>
          )}
          <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-semibold px-2 py-1 rounded-[6px] backdrop-blur-xs">
            🔍 Perbesar Foto
          </span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[99999] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[16px] max-w-[760px] w-full overflow-hidden shadow-2xl border border-[#DCE1DC]"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#DCE1DC] bg-[#F5F6F2]">
              <div>
                <h3 className="text-sm font-bold text-[#14201E]">{title}</h3>
                {subtitle && <p className="text-xs text-[#5F6E6A]">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-[8px] bg-white border border-[#DCE1DC] text-[#14201E] font-bold text-sm hover:bg-gray-100 cursor-pointer"
                aria-label="Tutup preview foto"
              >
                ✕
              </button>
            </div>

            <div className="bg-[#14201E] flex items-center justify-center p-3 max-h-[75vh] overflow-auto">
              {!imgError ? (
                <img
                  src={fotoUrl}
                  alt={title}
                  onError={() => setImgError(true)}
                  className="max-w-full max-h-[68vh] object-contain rounded-[8px]"
                />
              ) : (
                <div className="py-16 text-center text-sm text-gray-300">
                  Berkas foto tidak ditemukan ({fotoUrl}).
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 bg-white border-t border-[#DCE1DC] flex justify-between items-center text-xs text-[#5F6E6A]">
              <span className="truncate max-w-[70%]">File: {fotoUrl}</span>
              <a
                href={fotoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0F6B5C] font-semibold hover:underline"
              >
                Buka di Tab Baru ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
