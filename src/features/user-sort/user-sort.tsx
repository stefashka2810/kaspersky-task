import type { SelectHTMLAttributes } from "react";

export type SortKey = "fullName" | "position" | "email" | "groupName";
export type SortDirection = "asc" | "desc";

export type SortConfig = { key: SortKey; direction: SortDirection } | null;

interface UserSortProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "onChange"
> {
  sortConfig: SortConfig;
  onChange: (config: SortConfig) => void;
}

export const UserSort = ({
  sortConfig,
  onChange,
  className = "",
  ...props
}: UserSortProps) => {
  const value = sortConfig ? `${sortConfig.key}-${sortConfig.direction}` : "";

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (!val) {
      onChange(null);
      return;
    }
    const [key, direction] = val.split("-") as [SortKey, SortDirection];
    onChange({ key, direction });
  };

  return (
    <select
      value={value}
      onChange={handleChange}
      className={`p-2 rounded-xl outline-none transition-colors border border-[var(--color-primary)] bg-[var(--color-background)]  text-sm text-[var(--color-text)] cursor-pointer  ${className}`}
      {...props}
    >
      <option value="">Без сортировки</option>
      <option value="fullName-asc">Полное имя (А-Я)</option>
      <option value="fullName-desc">Полное имя (Я-А)</option>
      <option value="position-asc">Учетная запись (А-Я)</option>
      <option value="position-desc">Учетная запись (Я-А)</option>
      <option value="email-asc">Почта (А-Я)</option>
      <option value="email-desc">Почта (Я-А)</option>
      <option value="groupName-asc">Группа (А-Я)</option>
      <option value="groupName-desc">Группа (Я-А)</option>
    </select>
  );
};
