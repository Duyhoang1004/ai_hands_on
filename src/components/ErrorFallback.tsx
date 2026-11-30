import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorFallbackProps {
  message: string;
  onRetry: () => void;
}

export function ErrorFallback({ message, onRetry }: ErrorFallbackProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-950/20 px-6 py-12 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/10 text-rose-400">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-white">
        Không thể tải danh sách thành viên
      </h3>
      <p className="mt-2 max-w-md text-sm text-rose-200/80">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-400"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        <span>Thử lại</span>
      </button>
    </div>
  );
}
