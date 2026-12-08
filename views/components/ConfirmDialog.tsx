interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'primary' | 'warning';
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Dialog konfirmasi modern pengganti window.confirm bawaan browser.
 */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Ya, Lanjutkan',
  cancelLabel = 'Batal',
  variant = 'primary',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  const palette =
    variant === 'danger'
      ? {
          icon: '🚨',
          iconBg: '#FEE2E2',
          iconBorder: '#FCA5A5',
          btnBg: '#A8261D',
          btnHover: '#8E1F18',
        }
      : variant === 'warning'
      ? {
          icon: '⚠️',
          iconBg: '#FEF3C7',
          iconBorder: '#FCD34D',
          btnBg: '#D97706',
          btnHover: '#B45309',
        }
      : {
          icon: 'ℹ️',
          iconBg: '#EDF7F4',
          iconBorder: '#99F6E4',
          btnBg: '#0F6B5C',
          btnHover: '#0C574A',
        };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => !loading && onCancel()}
      className="fixed inset-0 z-[99998] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[18px] max-w-[420px] w-full p-5 sm:p-6 shadow-2xl border border-[#DCE1DC]"
      >
        <div className="flex items-start gap-3.5">
          <div
            style={{
              backgroundColor: palette.iconBg,
              borderColor: palette.iconBorder,
            }}
            className="w-11 h-11 rounded-[12px] border flex items-center justify-center text-xl shrink-0"
          >
            {palette.icon}
          </div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-[#14201E] mb-1">{title}</h3>
            <p className="text-xs sm:text-[13px] text-[#5F6E6A] leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 mt-5 pt-3 border-t border-[#F5F6F2]">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="h-[38px] px-4 rounded-[10px] border border-[#DCE1DC] bg-white hover:bg-gray-50 text-xs font-semibold text-[#5F6E6A] cursor-pointer disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            style={{ backgroundColor: palette.btnBg }}
            className="h-[38px] px-4 rounded-[10px] text-white text-xs font-bold shadow-xs cursor-pointer hover:opacity-90 disabled:opacity-50"
          >
            {loading ? 'Memproses…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
