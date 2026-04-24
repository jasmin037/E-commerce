import { Category, Brand } from "@/src/app/products.interface";
import SearchClient from "@/src/app/search/SearchClient";

async function getCategories(): Promise<Category[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/categories`,
  );
  const json = await res.json();
  return json.data;
}

async function getBrands(): Promise<Brand[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/brands`);
  const json = await res.json();
  return json.data;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = params.q || "";

  const [categories, brands] = await Promise.all([
    getCategories(),
    getBrands(),
  ]);

  return (
    <SearchClient
      initialCategories={categories || []}
      initialBrands={brands || []}
      initialQuery={initialQuery}
    />
  );
}
