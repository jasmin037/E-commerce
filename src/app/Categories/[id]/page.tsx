import {
  Category,
  Subcategory,
  AllProductData,
  AllProductsResponse,
} from "@/src/app/products.interface";
import ProductCard from "@/src/components/ProductCard/ProductCard";
import { LayoutGrid, Layers, ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

async function getCategoryDetails(id: string): Promise<Category> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/categories/${id}`,
  );
  const json = await res.json();
  return json.data;
}

async function getSubcategories(id: string): Promise<Subcategory[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/categories/${id}/subcategories`,
  );
  const json = await res.json();
  return json.data;
}

async function getCategoryProducts(id: string): Promise<AllProductData[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/products?category=${id}`,
  );
  const json: AllProductsResponse = await res.json();
  return json.data;
}

export default async function CategoryDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Parallel fetching for performance
  const [category, subcategories, products] = await Promise.all([
    getCategoryDetails(id),
    getSubcategories(id),
    getCategoryProducts(id),
  ]);

  if (!category) {
    return (
      <section className="bg-[#F8F9FA] min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-10 shadow-sm border border-gray-100 text-center">
          <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-red-500" />
          </div>
          <h1 className="text-3xl font-black text-gray-800 mb-4">
            Category not found
          </h1>
          <p className="text-gray-500 mb-8 leading-relaxed">
            We couldn't find the category you're looking for. It may have been
            moved or deleted.
          </p>
          <Link
            href="/Categories"
            className="inline-flex items-center gap-2 bg-linear-to-r from-[#0891b2] to-[#06b6d4] text-white px-8 py-4 rounded-2xl font-bold hover:shadow-lg transition-all active:scale-95 group"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            Back to Categories
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F8F9FA] min-h-screen pb-16">
      {/* Cyan/Teal Gradient Banner Section */}
      <div className="bg-linear-to-r from-[#0891b2] via-[#06b6d4] to-[#22d3ee] text-white py-14 mb-10 overflow-hidden relative shadow-lg">
        <div className="container mx-auto px-4 md:px-8 xl:px-16 relative z-10">
          <nav className="flex items-center space-x-2 text-sm font-medium mb-8 opacity-80 transition-all">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/60">/</span>
            <Link
              href="/Categories"
              className="hover:text-white transition-colors"
            >
              Categories
            </Link>
            <span className="text-white/60">/</span>
            <span className="text-white font-bold">{category.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center gap-8 animate-fade-in-up">
            <div className="bg-white/10 p-4 rounded-3xl backdrop-blur-md border border-white/20 shadow-xl shadow-black/5 w-24 h-24 md:w-32 md:h-32 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={category.image}
                alt={category.name}
                className="max-h-full max-w-full object-contain rounded-xl"
              />
            </div>
            <div className="space-y-1">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight drop-shadow-sm">
                {category.name}
              </h1>
              <p className="text-lg text-white/90 font-medium">
                Explore our full range of {category.name.toLowerCase()} products
              </p>
            </div>
          </div>
        </div>
        {/* Abstract Decorative Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 xl:px-16">
        {/* Section: Subcategories Filter Ribbon */}
        {subcategories && subcategories.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6 text-gray-800">
              <Layers className="w-5 h-5 text-[#0891b2]" />
              <h2 className="font-bold tracking-widest uppercase text-xs text-gray-500">
                Sub Categories
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {subcategories.map((sub) => (
                <div
                  key={sub._id}
                  className="bg-white px-5 py-2.5 rounded-2xl border border-gray-100 shadow-sm text-sm font-bold text-gray-600 hover:bg-linear-to-r hover:from-[#16A34A] hover:via-[#22C55E] hover:to-[#4ADE80] hover:text-white hover:border-transparent hover:scale-105 hover:shadow-md cursor-default transition-all duration-300"
                >
                  {sub.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section: Products Grid */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
          <h2 className="text-2xl font-black text-gray-800 flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-[#06b6d4]" />
            Products
          </h2>
          <Link
            href="/Categories"
            className="text-sm font-bold text-[#0891b2] hover:text-[#06b6d4] flex items-center gap-1 transition-all group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to All Categories
          </Link>
        </div>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-3xl border border-gray-100 shadow-sm">
            <div className="bg-gray-50 p-6 rounded-full mb-6">
              <ShoppingBag className="w-16 h-16 text-gray-200" />
            </div>
            <h3 className="text-2xl font-black text-gray-300">
              No products found
            </h3>
            <p className="text-gray-400 mt-2 max-w-sm">
              We couldn&apos;t find any products in this specific category at
              the moment.
            </p>
            <Link
              href="/shop"
              className="mt-8 bg-linear-to-r from-[#0891b2] to-[#06b6d4] text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all active:scale-95"
            >
              Browse Shop
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
