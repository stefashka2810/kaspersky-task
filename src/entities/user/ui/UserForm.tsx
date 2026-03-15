import { useForm } from "react-hook-form";
import { type CreateUserData, CreateUserSchema } from "../model/schema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../../../shared/ui/input";
import { Button } from "../../../shared/ui/button";

const UserForm = ({
  onSubmit,
  onCancel,
}: {
  onSubmit: (data: CreateUserData) => void;
  onCancel: () => void;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserData>({
    resolver: zodResolver(CreateUserSchema),
    mode: "all",
  });

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-xl shadow-md border border-[var(--color-primary)] overflow-hidden">
      <div className="px-6 py-4 bg-[var(--color-background)] border-b border-[var(--color-primary)]">
        <h2 className="text-xl font-semibold text-[var(--color-text)]">
          Добавление пользователя
        </h2>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
          Заполните поля ниже, чтобы создать новую учетную запись.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Input
            label="Имя"
            placeholder="Иван"
            {...register("firstName")}
            error={errors.firstName?.message}
          />
          <Input
            label="Фамилия"
            placeholder="Иванов"
            {...register("lastName")}
            error={errors.lastName?.message}
          />
        </div>

        <Input
          label="Электронная почта"
          type="email"
          placeholder="ivanov@example.com"
          {...register("email")}
          error={errors.email?.message}
        />

        <Input
          label="Учетная запись"
          placeholder="Разработчик"
          {...register("position")}
          error={errors.position?.message}
        />

        <Input
          label="Название группы (необязательно)"
          type="string"
          placeholder="Например, Разработка"
          {...register("groupName", {
            setValueAs: (v) => (v === "" ? null : v),
          })}
          error={errors.groupName?.message}
        />

        <div className="pt-2 flex justify-end gap-3 border-t border-[var(--color-secondary)] mt-6 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Отмена
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Сохранение..." : "Создать пользователя"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
