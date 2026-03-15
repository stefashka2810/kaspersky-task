import { Button } from "../../shared/ui/button.tsx";
import { useState } from "react";
import Modal from "../../shared/ui/modal.tsx";
import UserForm from "../../entities/user/ui/UserForm.tsx";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser } from "../../entities/user/api/userApi.ts";
import type { CreateUserData } from "../../entities/user/model/schema.ts";

const UserCreate = () => {
  const [open, setOpen] = useState(false);
  const client = useQueryClient();

  const { mutate } = useMutation({
    mutationKey: ["createUser"],
    mutationFn: createUser,
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["users"] });
      setOpen(false);
    },
  });

  const handleSubmit = (userData: CreateUserData) => {
    mutate(userData);
  };

  const handleClickCreateUser = () => {
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
  };

  return (
    <>
      {open && (
        <Modal open={open} onClose={handleCloseModal}>
          <UserForm onSubmit={handleSubmit} onCancel={handleCloseModal} />
        </Modal>
      )}
      <Button onClick={handleClickCreateUser} variant={"primary"}>
        Добавить пользователя
      </Button>
    </>
  );
};

export default UserCreate;
