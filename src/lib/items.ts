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
