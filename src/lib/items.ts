import { getDb } from "./db";
import type { Status, ItemType } from "./constants";

export interface ShelfItem {
  id: number;
  title: string;
  type: ItemType;
  genre: string | null;
  mood: string | null;
  rating: number | null;
  status: Status;
  coverUrl: string | null;
  notes: string | null;
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ItemInput {
  title: string;
  type: ItemType;
  genre: string | null;
  mood: string | null;
  rating: number | null;
  status: Status;
  coverUrl: string | null;
  notes: string | null;
  favorite?: boolean;
}

function toItem(row: Record<string, unknown>): ShelfItem {
  return {
    id: row.id as number,
    title: row.title as string,
    type: row.type as ItemType,
    genre: (row.genre as string) ?? null,
    mood: (row.mood as string) ?? null,
    rating: (row.rating as number) ?? null,
    status: row.status as Status,
    coverUrl: (row.coverUrl as string) ?? null,
    notes: (row.notes as string) ?? null,
    favorite: Boolean(row.favorite),
    createdAt: row.createdAt as string,
    updatedAt: row.updatedAt as string,
  };
}

export interface ShelfFilters {
  q?: string;
  type?: string;
  genre?: string;
  mood?: string;
  rating?: string;
  status?: string;
  favorite?: string;
  sort?: "recent" | "oldest" | "rating" | "title";
}

export function getItems(filters: ShelfFilters = {}): ShelfItem[] {
  const db = getDb();
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (filters.q) {
    conditions.push("(title LIKE ? OR notes LIKE ?)");
    const like = `%${filters.q}%`;
    params.push(like, like);
  }
  if (filters.type === "book" || filters.type === "movie") {
    conditions.push("type = ?");
    params.push(filters.type);
  }
  if (filters.genre) {
    conditions.push("genre = ?");
    params.push(filters.genre);
  }
  if (filters.mood) {
    conditions.push("mood = ?");
    params.push(filters.mood);
  }
  if (filters.rating) {
    const rating = Number(filters.rating);
    if (Number.isInteger(rating) && rating >= 1 && rating <= 5) {
      conditions.push("rating >= ?");
      params.push(rating);
    }
  }
  if (filters.status) {
    conditions.push("status = ?");
    params.push(filters.status);
  }
  if (filters.favorite === "1") {
    conditions.push("favorite = 1");
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const orderBy =
    filters.sort === "oldest"
      ? "createdAt ASC, id ASC"
      : filters.sort === "rating"
        ? "rating DESC NULLS LAST, title COLLATE NOCASE ASC, id ASC"
        : filters.sort === "title"
          ? "title COLLATE NOCASE ASC, id ASC"
          : "createdAt DESC, id DESC";

  const rows = db
    .prepare(`SELECT * FROM items ${where} ORDER BY ${orderBy}`)
    .all(...params);
  return rows.map((row) => toItem(row as Record<string, unknown>));
}

export function getItem(id: number): ShelfItem | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM items WHERE id = ?").get(id);
  return row ? toItem(row as Record<string, unknown>) : null;
}

export function createItem(input: ItemInput): ShelfItem {
  const db = getDb();
  const now = new Date().toISOString();
  const result = db
    .prepare(
      `INSERT INTO items (title, type, genre, mood, rating, status, coverUrl, notes, favorite, createdAt, updatedAt)
       VALUES (@title, @type, @genre, @mood, @rating, @status, @coverUrl, @notes, @favorite, @createdAt, @updatedAt)`,
    )
    .run({
      title: input.title,
      type: input.type,
      genre: input.genre,
      mood: input.mood,
      rating: input.rating,
      status: input.status,
      coverUrl: input.coverUrl,
      notes: input.notes,
      favorite: input.favorite ? 1 : 0,
      createdAt: now,
      updatedAt: now,
    });
  const item = getItem(Number(result.lastInsertRowid));
  if (!item) throw new Error("Failed to create item");
  return item;
}

export function updateItem(id: number, input: ItemInput): ShelfItem | null {
  const db = getDb();
  const now = new Date().toISOString();
  const result = db
    .prepare(
      `UPDATE items
       SET title = @title, type = @type, genre = @genre, mood = @mood,
           rating = @rating, status = @status, coverUrl = @coverUrl,
           notes = @notes, favorite = @favorite, updatedAt = @updatedAt
       WHERE id = @id`,
    )
    .run({
      id,
      title: input.title,
      type: input.type,
      genre: input.genre,
      mood: input.mood,
      rating: input.rating,
      status: input.status,
      coverUrl: input.coverUrl,
      notes: input.notes,
      favorite: input.favorite ? 1 : 0,
      updatedAt: now,
    });
  if (result.changes === 0) return null;
  return getItem(id);
}

export function toggleFavorite(id: number): ShelfItem | null {
  const db = getDb();
  const item = getItem(id);
  if (!item) return null;
  db.prepare("UPDATE items SET favorite = ?, updatedAt = ? WHERE id = ?").run(
    item.favorite ? 0 : 1,
    new Date().toISOString(),
    id,
  );
  return getItem(id);
}

export function deleteItem(id: number): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM items WHERE id = ?").run(id);
  return result.changes > 0;
}

export function countBy(field: "type" | "status", value: string): number {
  const db = getDb();
  const row = db
    .prepare(`SELECT COUNT(*) as n FROM items WHERE ${field} = ?`)
    .get(value) as { n: number };
  return row.n;
}

export function countFavorites(): number {
  const db = getDb();
  const row = db
    .prepare("SELECT COUNT(*) as n FROM items WHERE favorite = 1")
    .get() as { n: number };
  return row.n;
}

export function countAll(): number {
  const db = getDb();
  const row = db.prepare("SELECT COUNT(*) as n FROM items").get() as {
    n: number;
  };
  return row.n;
}

export function getRecent(limit = 6): ShelfItem[] {
  const safeLimit = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 6;
  const rows = getDb().prepare("SELECT * FROM items ORDER BY createdAt DESC, id DESC LIMIT ?").all(safeLimit);
  return rows.map(row => toItem(row as Record<string, unknown>));
}