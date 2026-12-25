"use server";
import getDb from "@/lib/db";

export async function createOption(formData: FormData) {
    const name = formData.get("name") as string;
    const value = formData.get("value") as string;
    const db = await getDb();
    await db.execute({ sql: "INSERT INTO options (name, value) VALUES (?, ?)", args: [name, value] });
}

export async function deleteOption(id: number) {
    const db = await getDb();
    await db.execute({ sql: "DELETE FROM options WHERE id = ?", args: [id] });
}

export async function updateOption(id: number, name: string, value: string) {
    const db = await getDb();
    await db.execute({ sql: "UPDATE options SET name = ?, value = ? WHERE id = ?", args: [name, value, id] });
}

export async function getOptions() {
    const db = await getDb();
    const rs = await db.execute("SELECT * FROM options");
    return rs.rows as any[];
}
