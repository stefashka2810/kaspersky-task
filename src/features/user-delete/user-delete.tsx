import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUser } from "../../entities/user/api/userApi";
import { Trash2 } from "lucide-react";

interface UserDeleteProps {
  userId: number;
}

export const UserDelete = ({ userId }: UserDeleteProps) => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: () => deleteUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        mutate();
      }}
      disabled={isPending}
      className={`p-2 rounded-md transition-colors  hover:bg-[var(--color-primary)] ${
        isPending ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      }`}
      aria-label="Удалить пользователя"
    >
      <Trash2 />
    </button>
  );
};
