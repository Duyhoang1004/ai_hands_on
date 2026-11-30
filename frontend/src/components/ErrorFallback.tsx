import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorFallbackProps {
  message: string;
  onRetry: () => void;
}

export function ErrorFallback({ message, onRetry }: ErrorFallbackProps) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-2xl border border-[#DC2626]/25 bg-red-50/80 px-6 py-12 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DC2626]/10 text-[#DC2626]">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-[family-name:var(--font-heading)] text-base font-semibold text-[#1E293B]">
        Không thể tải danh sách thành viên
      </h3>
      <p className="mt-2 max-w-md text-sm text-[#475569]">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        <span>Thử lại</span>
      </button>
    </div>
  );
}
