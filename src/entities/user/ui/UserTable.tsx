import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { getUsers } from "../api/userApi.ts";
import UserTableRow from "./UserTableRow.tsx";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import type { SortConfig } from "../../../features/user-sort/user-sort.tsx";

interface UserTableProps {
  searchValue: string;
  sortConfig: SortConfig;
}

const UserTable = ({ searchValue, sortConfig }: UserTableProps) => {
  const {
    data: users,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const [selectedUsers, setSelectedUsers] = useState<Set<number>>(new Set());

  const debouncedSearch = searchValue;

  const handleSelectAll = (filteredUsers: typeof users) => {
    if (filteredUsers && selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set());
    } else if (filteredUsers) {
      setSelectedUsers(new Set(filteredUsers.map((u) => u.id)));
    }
  };

  const handleSelectUser = (id: number) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedUsers(newSelected);
  };

  const displayUsers = useMemo(() => {
    if (!users) return [];

    let result = [...users];

    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(
        (u) =>
          u.firstName.toLowerCase().includes(lowerSearch) ||
          u.lastName.toLowerCase().includes(lowerSearch) ||
          u.email.toLowerCase().includes(lowerSearch) ||
          (u.position && u.position.toLowerCase().includes(lowerSearch)),
      );
    }

    if (sortConfig) {
      result.sort((a, b) => {
        let aVal = "";
        let bVal = "";

        if (sortConfig.key === "fullName") {
          aVal = `${a.firstName} ${a.lastName}`.toLowerCase();
          bVal = `${b.firstName} ${b.lastName}`.toLowerCase();
        } else {
          aVal = (a[sortConfig.key] || "").toString().toLowerCase();
          bVal = (b[sortConfig.key] || "").toString().toLowerCase();
        }

        const comparison = aVal.localeCompare(bVal);
        return sortConfig.direction === "asc" ? comparison : -comparison;
      });
    }

    return result;
  }, [users, debouncedSearch, sortConfig]);

  if (isLoading)
    return (
      <div className="w-full rounded-xl overflow-hidden border border-[var(--color-primary)] bg-white shadow-sm">
        <div className="grid grid-cols-[2fr_1.5fr_2fr_1.5fr_40px] items-center gap-4 px-4 py-3 bg-[var(--color-background)] border-b border-[var(--color-background)] text-sm font-semibold text-[var(--color-text-secondary)]">
          <div className="flex items-center gap-3">
            <Skeleton width={16} height={16} borderRadius={4} />
            <span>Полное имя</span>
          </div>
          <div>Учетная запись</div>
          <div>Электронная почта</div>
          <div>Группа</div>
          <div></div>
        </div>

        <div className="flex flex-col [&>div:nth-child(even)]:bg-[var(--color-background)]">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-[2fr_1.5fr_2fr_1.5fr_40px] gap-4 px-4 py-3 items-center border-b border-[var(--color-background)]"
            >
              <div className="flex items-center gap-3 w-full">
                <Skeleton
                  width={16}
                  height={16}
                  borderRadius={4}
                  style={{ marginRight: "8px" }}
                />
                <Skeleton width="60%" />
              </div>
              <div className="w-full">
                <Skeleton width="50%" />
              </div>
              <div className="w-full">
                <Skeleton width="70%" />
              </div>
              <div className="w-full">
                <Skeleton width="40%" />
              </div>
              <div className="w-full">
                <Skeleton width={24} height={24} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );

  if (error)
    return (
      <div className="p-8 text-center text-red-500 rounded-xl border border-red-200 bg-red-50">
        Ошибка при загрузке данных: {error.message}
      </div>
    );

  const isAllSelected =
    displayUsers.length > 0 && selectedUsers.size === displayUsers.length;
  const isIndeterminate =
    selectedUsers.size > 0 && selectedUsers.size < displayUsers.length;

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="rounded-xl overflow-hidden border border-[var(--color-primary)] bg-white shadow-sm">
        <div className="grid grid-cols-[2fr_1.5fr_2fr_1.5fr_40px] items-center gap-4 px-4 py-3 bg-[var(--color-background)] border-b border-[var(--color-background)] text-sm font-semibold text-[var(--color-text-secondary)]">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={isAllSelected}
              ref={(input) => {
                if (input) input.indeterminate = isIndeterminate || false;
              }}
              onChange={() => handleSelectAll(displayUsers)}
              className="w-4 h-4 rounded border-gray-300 mr-2 flex-shrink-0 cursor-pointer accent-[var(--color-marked)]"
            />
            <span className="uppercase tracking-wide text-xs">Полное имя</span>
          </div>

          <span className="uppercase tracking-wide text-xs">
            Учетная запись
          </span>

          <span className="uppercase tracking-wide text-xs">
            Электронная почта
          </span>

          <span className="uppercase tracking-wide text-xs">Группа</span>
        </div>

        <div className="flex flex-col [&>div:nth-child(even)]:bg-[var(--color-background)]">
          {displayUsers.map((user) => (
            <UserTableRow
              key={user.id}
              user={user}
              isSelected={selectedUsers.has(user.id)}
              onSelect={handleSelectUser}
            />
          ))}
          {displayUsers.length === 0 && (
            <div className="p-12 text-center text-[var(--color-text-secondary)] flex flex-col items-center gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-[var(--color-primary)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {users?.length === 0
                ? "Пользователи не найдены. Добавьте нового!"
                : "По вашему запросу ничего не найдено. Попробуйте изменить фильтры."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserTable;
