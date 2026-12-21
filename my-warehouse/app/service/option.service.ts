"use server";
import db from "@/lib/db";

export async function createOption(formData: FormData) {
    const name = formData.get("name") as string;
    const value = formData.get("value") as string;
    db.prepare("INSERT INTO options (name, value) VALUES (?, ?)").run(name, value);
}

export async function deleteOption(id: number) {
    db.prepare("DELETE FROM options WHERE id = ?").run(id);
}

export async function updateOption(id: number, name: string, value: string) {
    db.prepare("UPDATE options SET name = ?, value = ? WHERE id = ?").run(name, value, id);
}
export async function getOptions() {
    return db.prepare("SELECT * FROM options").all() as any[];
}