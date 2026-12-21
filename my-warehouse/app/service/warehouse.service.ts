"use server";
import db from "@/lib/db";
import {Warehouse} from "@/app/types/warehouse.interface";

export async function createWarehouse(formData: FormData) {
    const nome = formData.get("name") as string;
    const indirizzo = formData.get("address") as string;
    const description = formData.get("description") as string;
    const quantityRaw = formData.get("quantity");
    const quantity = isNaN(Number(quantityRaw)) ? 0: Number(quantityRaw);

    db.prepare("INSERT INTO warehouses (name, address) VALUES (?, ?)").run(nome, indirizzo);
}

export async function deleteWarehouse(id: number) {
    db.prepare("DELETE FROM warehouses WHERE id = ?").run(id);
}

export async function updateWarehouse(id: number, name: string, address: string) {
    db.prepare("UPDATE warehouses SET name = ?, address = ? WHERE id = ?").run(name, address, id);
}
export async function getWarehouses() {
    return db.prepare("SELECT * FROM warehouses").all() as Warehouse[];
}