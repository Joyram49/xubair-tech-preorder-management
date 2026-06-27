import { PreorderListPage } from "@/components/preorders/preorder-list-page";
import { getPreorders, getStatusCounts } from "@/lib/data/preorders";
import { parsePreorderListQuery } from "@/lib/search-params";

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedSearchParams = await searchParams;
  const query = parsePreorderListQuery(resolvedSearchParams);

  const [{ preorders, total, page, pageSize }, statusCounts] =
    await Promise.all([getPreorders(query), getStatusCounts()]);

  return (
    <PreorderListPage
      preorders={preorders}
      total={total}
      page={page}
      pageSize={pageSize}
      query={query}
      statusCounts={statusCounts}
    />
  );
}
