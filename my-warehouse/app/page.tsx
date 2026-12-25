export const dynamic = "force-dynamic";

import React from "react";
import { getUsers } from "@/app/service/user.service";
import { getOptions } from "@/app/service/option.service";
import { getWarehouses } from "@/app/service/warehouse.service";

import UserTable from "./components/user.table";
import OptionsTable from "./components/options.table";
import WarehouseTable from "./components/warehouse.table";


export default async function Home() {
  const users = await getUsers();
  const options = await getOptions();
  const warehouses = await getWarehouses();

  return (
    <main style={{ padding: "40px" }}>
      <h1>Utenti</h1>

      <UserTable users={users} />
      <br />

      <h1>Opzioni</h1>
      <OptionsTable options={options} />
      <br />

      
      <h1>Magazzini</h1>
      <WarehouseTable warehouses={warehouses} />
      <br />

    </main>
  );
}