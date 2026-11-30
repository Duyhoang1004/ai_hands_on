export function MembersSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Đang tải danh sách thành viên…"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {[0, 1, 2, 3].map((item) => (
        <div
          key={item}
          className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
        >
          <div>
            <div className="flex items-start justify-between">
              <div className="h-14 w-14 animate-pulse rounded-full bg-[#E9EFF8]" />
              <div className="h-6 w-12 animate-pulse rounded-full bg-[#E9EFF8]" />
            </div>
            <div className="mt-4 h-5 w-36 animate-pulse rounded bg-[#E9EFF8]" />
            <div className="mt-2 h-3.5 w-28 animate-pulse rounded bg-[#E9EFF8]" />
            <div className="mt-4 h-16 w-full animate-pulse rounded bg-[#E9EFF8]" />
            <div className="mt-4 flex gap-2">
              <div className="h-6 w-16 animate-pulse rounded bg-[#E9EFF8]" />
              <div className="h-6 w-20 animate-pulse rounded bg-[#E9EFF8]" />
            </div>
          </div>
          <div className="mt-6 h-11 w-full animate-pulse rounded-xl bg-[#E9EFF8]" />
        </div>
      ))}
    </div>
  );
}
