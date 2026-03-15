import UserTable from "../../entities/user/ui/UserTable.tsx";
import UserCreate from "../../features/user-create/user-create.tsx";
import { Button } from "../../shared/ui/button.tsx";
import { UserSearch } from "../../features/user-search/user-search.tsx";
import type { SortConfig } from "../../features/user-sort/user-sort.tsx";
import { UserSort } from "../../features/user-sort/user-sort.tsx";
import { useNavigate } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import { useState } from "react";

const UsersPage = () => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/", { replace: true })}
                className="gap-1 "
              >
                <MoveLeft className="w-4 h-4" /> Назад
              </Button>
              <h1 className="text-2xl font-bold text-[var(--color-text)] bg-[var(--color-marked)] p-1 m-0 leading-none">
                Пользователи
              </h1>
            </div>
            <p className="text-[var(--color-text-secondary)] text-sm ml-2">
              Управление сотрудниками: поиск, добавление и сортировка
            </p>
          </div>

          <div className="flex items-center gap-3 ml-2 sm:ml-0">
            <UserCreate />
          </div>
        </header>

        <div className="bg-white p-4 rounded-xl border border-[var(--color-primary)] shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:w-auto flex-1">
            <UserSearch value={searchValue} onChange={setSearchValue} />
          </div>

          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4 items-center shrink-0">
            <UserSort sortConfig={sortConfig} onChange={setSortConfig} />
          </div>
        </div>

        <UserTable searchValue={searchValue} sortConfig={sortConfig} />
      </div>
    </div>
  );
};

export default UsersPage;
