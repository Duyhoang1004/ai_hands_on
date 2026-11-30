import type { RoleFilter as RoleFilterType } from "@/lib/schemas";

const ROLE_OPTIONS: ReadonlyArray<{ value: RoleFilterType; label: string }> = [
  { value: "All", label: "All" },
  { value: "PM", label: "PM" },
  { value: "BA", label: "BA" },
  { value: "FE", label: "FE" },
  { value: "BE", label: "BE" },
];

interface RoleFilterProps {
  selectedRole: RoleFilterType;
  onSelectRole: (role: RoleFilterType) => void;
}

export function RoleFilter({ selectedRole, onSelectRole }: RoleFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Lọc thành viên theo vai trò"
      className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
    >
      {ROLE_OPTIONS.map((option) => {
        const isActive = selectedRole === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectRole(option.value)}
            className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1 ${
              isActive
                ? "bg-[#2563EB] text-white shadow-xs"
                : "text-[#475569] hover:bg-[#E9EFF8] hover:text-[#1E293B]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
