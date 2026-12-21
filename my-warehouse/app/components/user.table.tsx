"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import Table from "./table.component";
import { User } from "../types/user.interface";
import { deleteUser, createUser } from "@/app/service/user.service";

interface UserTableProps {
  users: User[];
}

export default function UserTable({ users }: UserTableProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = (row: User) => {
    startTransition(async () => {
      await deleteUser(row.id);
      router.refresh();
    });
  };

  const handleAdd = (values: Partial<User>) => {
    startTransition(async () => {
      const form = new FormData();
      if (values.name) form.set("name", String(values.name));
      await createUser(form);
      router.refresh();
    });
  };

  return (
    <Table
      columns={[
        { header: "ID", accessor: "id" },
        { header: "Nome", accessor: "name" },
      ]}
      data={users}
      onDelete={handleDelete}
      onAdd={handleAdd}
    />
  );
}
