import { notFound } from "next/navigation";

import { PreorderView } from "@/components/preorders/preorder-view";
import { getPreorderById } from "@/lib/data/preorders";

interface ViewPreorderPageProps {
  params: Promise<{ id: string }>;
}

export default async function ViewPreorderPage({
  params,
}: ViewPreorderPageProps) {
  const { id } = await params;
  const preorder = await getPreorderById(id);

  if (!preorder) {
    notFound();
  }

  return <PreorderView preorder={preorder} />;
}
