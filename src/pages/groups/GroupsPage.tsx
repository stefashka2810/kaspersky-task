import "react-loading-skeleton/dist/skeleton.css";
import GroupGrid from "../../entities/group/ui/GroupGrid.tsx";
import { MoveLeft } from "lucide-react";
import { Button } from "../../shared/ui/button.tsx";
import { useNavigate } from "react-router-dom";

const GroupsPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[var(--color-background)] p-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <header className="flex flex-row justify-between">
          <div className={"flex flex-col gap-2"}>
            <h1 className="text-3xl font-bold text-[var(--color-text)] bg-[var(--color-marked)] w-fit p-1">
              Группы пользователей
            </h1>
            <p className="text-[var(--color-text-secondary)]">
              Здесь представлены актуальные отделы и рабочие группы компании.
            </p>
          </div>

          <Button
            variant={"outline"}
            onClick={() => navigate("/", { replace: true })}
            className={"gap-1"}
          >
            <MoveLeft /> Назад
          </Button>
        </header>

        <GroupGrid></GroupGrid>
      </div>
    </div>
  );
};

export default GroupsPage;
