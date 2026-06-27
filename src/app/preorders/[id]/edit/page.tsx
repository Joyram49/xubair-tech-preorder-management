import { notFound } from "next/navigation";

import { getPreorderById } from "@/lib/data/preorders";
import { PreorderForm } from "@/components/preorders/preorder-form";

interface EditPreorderPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPreorderPage({
  params,
}: EditPreorderPageProps) {
  const { id } = await params;
  const preorder = await getPreorderById(id);

  if (!preorder) {
    notFound();
  }

  return <PreorderForm mode="edit" preorder={preorder} />;
}
