import {
  AllProductData,
  AllProductsResponse,
} from "@/src/app/products.interface";
import ProductCard from "@/src/components/ProductCard/ProductCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
    <section className="bg-[#F8F9FA] py-16">
      <div className="w-full max-w-[1440px] mx-auto px-4">
        {/* Header Section */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-1.5 rounded-full bg-linear-to-b from-[#00BC7D] to-[#007A55]"></div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1E2939]">
              Featured <span className="text-[#00BC7D]">Products</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-2 text-[#00BC7D] font-bold hover:underline group transition-all"
          >
            Explore All Products{" "}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {productList?.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-10 flex flex-col items-center sm:hidden">
          <Link href="/shop" className="w-full">
            <button className="w-full bg-white border-2 border-[#00BC7D]/20 text-[#00BC7D] py-4 rounded-2xl font-black text-sm hover:bg-[#00BC7D] hover:text-white transition-all active:scale-95 shadow-sm">
              View All Products
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
