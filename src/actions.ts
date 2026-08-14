"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  createItem,
  updateItem,
  deleteItem,
  toggleFavorite,
  getItem,
} from "@/lib/items";
import { saveCover, deleteCover } from "@/lib/covers";
import { parseInput } from "@/lib/parse";

export type FormResult = { error?: string } | null;

export async function createItemAction(
  _prev: FormResult,
  formData: FormData,
): Promise<FormResult> {
  const parsed = parseInput(formData);
  if ("error" in parsed) return { error: parsed.error };

  const coverFile = formData.get("coverFile") as File | null;
  let savedCover: string | null = null;
  if (coverFile && coverFile.size > 0) {
    try {
      savedCover = await saveCover(coverFile);
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Could not save cover." };
    }
  }

  const item = createItem({
    ...parsed.input,
    coverUrl: savedCover ?? parsed.input.coverUrl,
  });
  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/shelf");
  redirect(`/shelf/${item.id}`);
}

export async function updateItemAction(
  id: number,
  _prev: FormResult,
  formData: FormData,
): Promise<FormResult> {
  const parsed = parseInput(formData);
  if ("error" in parsed) return { error: parsed.error };

  const existing = getItem(id);
  if (!existing) return { error: "Item not found." };

  const coverFile = formData.get("coverFile") as File | null;
  const removeCover = formData.get("removeCover") === "on";
  let savedCover: string | null = null;

  if (coverFile && coverFile.size > 0) {
    try {
      savedCover = await saveCover(coverFile);
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Could not save cover." };
    }
  }

  let coverUrl = parsed.input.coverUrl;
  if (savedCover) {
    coverUrl = savedCover;
  } else if (removeCover) {
    coverUrl = null;
  }

  if ((savedCover || removeCover) && existing.coverUrl?.startsWith("/covers/")) {
    deleteCover(existing.coverUrl);
  }

  const item = updateItem(id, { ...parsed.input, coverUrl });
  if (!item) return { error: "Item not found." };
  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/shelf");
  revalidatePath(`/shelf/${id}`);
  redirect(`/shelf/${id}`);
}

export async function deleteItemAction(
  id: number,
): Promise<{ error?: string }> {
  const existing = getItem(id);
  if (!existing) return { error: "Item not found." };
  deleteItem(id);
  if (existing.coverUrl?.startsWith("/covers/")) {
    deleteCover(existing.coverUrl);
  }
  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/shelf");
  redirect("/shelf");
}

export async function toggleFavoriteAction(id: number): Promise<void> {
  toggleFavorite(id);
  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/shelf");
  revalidatePath(`/shelf/${id}`);
}