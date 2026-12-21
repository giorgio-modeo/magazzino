"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import Table from "./table.component";
import { Option } from "../types/option.interface";
import { deleteOption, createOption } from "@/app/service/option.service";

interface OptionsTableProps {
  options: Option[];
}

export default function OptionsTable({ options }: OptionsTableProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = (row: Option) => {
    startTransition(async () => {
      await deleteOption(row.id);
      router.refresh();
    });
  };

  const handleAdd = (values: Partial<Option>) => {
    startTransition(async () => {
      const form = new FormData();
      if (values.name) form.set("name", String(values.name));
      if (values.value) form.set("value", String(values.value));
      await createOption(form);
      router.refresh();
    });
  };

  return (
    <Table
      columns={[
        { header: "ID", accessor: "id" },
        { header: "Nome", accessor: "name" },
        { header: "Valore", accessor: "value" },
      ]}
      data={options}
      onDelete={handleDelete}
      onAdd={handleAdd}
    />
  );
}
