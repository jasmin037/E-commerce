import {
  AllProductData,
  AllProductsResponse,
} from "@/src/app/products.interface";
import ProductCard from "@/src/components/ProductCard/ProductCard";
import { Box } from "lucide-react";
import Link from "next/link";

export default async function Products() {
  async function getProducts(): Promise<AllProductData[]> {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/products`,
    );
    const data: AllProductsResponse = await res.json();
    return data.data;
  }

  const productList = await getProducts();

  return (
    <section className="bg-[#F8F9FA] min-h-screen pb-16">
      {/* Green Banner Section with Custom Linear Gradient */}
      <div className="bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] text-white py-14 mb-10 overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-8 xl:px-16 relative z-10">
          <nav className="flex items-center space-x-2 text-sm font-medium mb-6 opacity-80">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/60">/</span>
            <span className="text-white font-bold">All Products</span>
          </nav>

          <div className="flex items-center gap-6">
            <div className="bg-white/15 p-4 rounded-2xl backdrop-blur-md border border-white/20 shadow-xl shadow-black/5">
              <Box className="w-10 h-10 text-white" strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight drop-shadow-sm">
                All Products
              </h1>
              <p className="text-lg text-white/90 font-medium">
                Explore our complete product collection
              </p>
            </div>
          </div>
        </div>
        {/* Subtle Decorative Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 xl:px-16">
        {/* Showing Products Count */}
        <div className="mb-8 flex items-center justify-between">
          <div className="text-white font-bold uppercase tracking-wider text-xs bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] px-4 py-2 rounded-full shadow-md transition-all hover:scale-105 hover:brightness-110 select-none cursor-default">
            Showing {productList?.length || 0} products
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {productList?.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {productList?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Box className="w-16 h-16 text-gray-200 mb-4" />
            <h3 className="text-xl font-bold text-gray-400">
              No products found
            </h3>
          </div>
        )}
      </div>
    </section>
  );
}
