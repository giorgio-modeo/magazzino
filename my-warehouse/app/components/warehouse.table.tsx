"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import Table from "./table.component";
import { Warehouse } from "../types/warehouse.interface";
import { deleteWarehouse, createWarehouse } from "@/app/service/warehouse.service";

interface WarehouseTableProps {
  warehouses: Warehouse[];
}

export default function WarehouseTable({ warehouses }: WarehouseTableProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = (row: Warehouse) => {
    startTransition(async () => {
      await deleteWarehouse(row.id);
      router.refresh();
    });
  };

  const handleAdd = (values: Partial<Warehouse>) => {
    startTransition(async () => {
      const form = new FormData();
      if (values.name) form.set("name", String(values.name));
      if (values.address) form.set("address", String(values.address));
      // other fields are ignored for now
      await createWarehouse(form);
      router.refresh();
    });
  };

  return (
    <Table
      columns={[
        { header: "ID", accessor: "id" },
        { header: "Nome", accessor: "name" },
        { header: "Indirizzo", accessor: "address" },
      ]}
      data={warehouses}
      onDelete={handleDelete}
      onAdd={handleAdd}
    />
  );
}
