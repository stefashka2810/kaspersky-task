import { Link } from "react-router-dom";
import { Button } from "../../shared/ui/button";
import { UsersRound } from "lucide-react";

const WelcomePage = () => {
  return (
    <div className="min-h-screen  flex flex-col items-center justify-center p-4">
      <div className="max-w-3xl bg-white/70  rounded-2xl  overflow-hidden">
        <div className={`p-8 text-center`}>
          <h1 className="flex flex-row gap-2 items-center bg-[var(--color-marked)] font-semibold text-3xl mb-2 w-fit mx-auto px-2">
            Панель управления пользователями
            <UsersRound strokeWidth={3} className={"hidden md:block"} />
          </h1>
        </div>

        <div className="p-8">
          <div className="mb-8  space-y-1 text-center text-lg">
            <p>
              Добро пожаловать! Это тестовое задание по разработке интерфейса
              управления пользователями.
            </p>
            <p>Выберите один из разделов ниже, чтобы начать работу:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow flex flex-col items-center text-center">
              <h2 className="text-2xl font-semibold  mb-3">Пользователи</h2>
              <p className="mb-6 flex-grow">
                Управление списком пользователей: поиск, сортировка, добавление
                и удаление.
              </p>
              <Link to="/users" className="w-full">
                <Button variant={"secondary"} fullWidth>
                  Перейти к пользователям
                </Button>
              </Link>
            </div>

            <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow flex flex-col items-center text-center">
              <h2 className="text-2xl font-semibold mb-3 ">Группы</h2>
              <p className=" mb-6 flex-grow">
                Просмотр и управление группами пользователей.
              </p>
              <Link to="/groups" className="w-full">
                <Button variant="secondary" fullWidth>
                  Перейти к группам
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
