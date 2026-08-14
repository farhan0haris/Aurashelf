import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getItem } from "@/lib/items";
import { updateItemAction } from "@/actions";
import { ItemForm } from "@/components/item-form";

export async function generateMetadata(
  props: PageProps<"/shelf/[id]/edit">,
): Promise<Metadata> {
  const { id } = await props.params;
  const item = getItem(Number(id));
  return { title: item ? `Edit ${item.title}` : "Edit item" };
}

export default async function EditItemPage(
  props: PageProps<"/shelf/[id]/edit">,
) {
  const { id } = await props.params;
  const item = getItem(Number(id));
  if (!item) notFound();

  return (
    <ItemForm
      action={updateItemAction.bind(null, item.id)}
      item={item}
      title="Edit item"
      subtitle={`Update the details for “${item.title}”.`}
    />
  );
}