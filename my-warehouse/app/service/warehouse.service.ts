"use server";
import getDb from "@/lib/db";
import { Warehouse } from "@/app/types/warehouse.interface";

export async function createWarehouse(formData: FormData) {
    const name = formData.get("name") as string;
    const address = formData.get("address") as string;
    const db = await getDb();
    await db.execute({ sql: "INSERT INTO warehouses (name, address) VALUES (?, ?)", args: [name, address] });
}

export async function deleteWarehouse(id: number) {
    const db = await getDb();
    await db.execute({ sql: "DELETE FROM warehouses WHERE id = ?", args: [id] });
}

export async function updateWarehouse(id: number, name: string, address: string) {
    const db = await getDb();
    await db.execute({ sql: "UPDATE warehouses SET name = ?, address = ? WHERE id = ?", args: [name, address, id] });
}

export async function getWarehouses() {
    const db = await getDb();
    const rs = await db.execute("SELECT * FROM warehouses");
    return rs.rows as unknown as Warehouse[];
}
