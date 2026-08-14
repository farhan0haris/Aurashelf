import type { Metadata } from "next";
import { createItemAction } from "@/actions";
import { ItemForm } from "@/components/item-form";

export const metadata: Metadata = {
  title: "Add item",
};

export default function NewItemPage() {
  return (
    <ItemForm
      action={createItemAction}
      title="Add to your shelf"
      subtitle="A book or movie you want to remember — and the mood it brings."
    />
  );
}