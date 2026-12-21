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

  const coverFile = formData.get("coverFile");
  let savedCover: string | null = null;
  if (coverFile instanceof File && coverFile.size > 0) {
    try {
      savedCover = await saveCover(coverFile);
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Could not save cover." };
    }
  }

  let item;
  try {
    item = createItem({ ...parsed.input, coverUrl: savedCover ?? parsed.input.coverUrl });
  } catch {
    if (savedCover) deleteCover(savedCover);
    return { error: "Could not save item. Please try again." };
  }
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

  const coverFile = formData.get("coverFile");
  const removeCover = formData.get("removeCover") === "on";
  let savedCover: string | null = null;

  if (coverFile instanceof File && coverFile.size > 0) {
    try {
      savedCover = await saveCover(coverFile);
    } catch (e) {
      return { error: e instanceof Error ? e.message : "Could not save cover." };
    }
  }

  // An empty URL on an uploaded-cover edit means keep the existing file.
  // Remove it only after the database update succeeds.
  const coverUrl = savedCover ?? (removeCover ? null :
    parsed.input.coverUrl ?? (existing.coverUrl?.startsWith("/covers/") ? existing.coverUrl : null));
  let item;
  try {
    item = updateItem(id, { ...parsed.input, coverUrl });
  } catch {
    if (savedCover) deleteCover(savedCover);
    return { error: "Could not update item. Please try again." };
  }
  if (!item) {
    if (savedCover) deleteCover(savedCover);
    return { error: "Item not found." };
  }
  if (existing.coverUrl !== coverUrl) deleteCover(existing.coverUrl);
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