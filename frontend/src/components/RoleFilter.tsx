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
      className="flex flex-wrap items-center gap-2"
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
            className={`rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
              isActive
                ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/30"
                : "border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
