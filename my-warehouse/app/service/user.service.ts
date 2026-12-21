"use server";
import db from "@/lib/db";

export async function createUser(formData: FormData) {
    const name = formData.get("name") as string;

    if (!name?.trim()) return;

    db.prepare("INSERT INTO users (name) VALUES (?)").run(name);
}

export async function getUsers() {
    return db.prepare("SELECT * FROM users").all() as any[];
}

export async function deleteUser(id: number) {
    db.prepare("DELETE FROM users WHERE id = ?").run(id);
}

export async function updateUser(id: number, name: string) {
    db.prepare("UPDATE users SET name = ? WHERE id = ?").run(name, id);
}