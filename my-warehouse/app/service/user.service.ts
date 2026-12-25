"use server";
import getDb from "@/lib/db";

export async function createUser(formData: FormData) {
    const name = formData.get("name") as string;
    if (!name?.trim()) return;
    const db = await getDb();
    await db.execute({ sql: "INSERT INTO users (name) VALUES (?)", args: [name] });
}

export async function getUsers() {
    const db = await getDb();
    const rs = await db.execute("SELECT * FROM users");
    return rs.rows as any[];
}

export async function deleteUser(id: number) {
    const db = await getDb();
    await db.execute({ sql: "DELETE FROM users WHERE id = ?", args: [id] });
}

export async function updateUser(id: number, name: string) {
    const db = await getDb();
    await db.execute({ sql: "UPDATE users SET name = ? WHERE id = ?", args: [name, id] });
}
