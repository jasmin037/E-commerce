import {
  Brand,
  AllProductData,
  AllProductsResponse,
} from "@/src/app/products.interface";
import ProductCard from "@/src/components/ProductCard/ProductCard";
import { Tag, ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

async function getBrandDetails(id: string): Promise<Brand> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/brands/${id}`,
  );
  const json = await res.json();
  return json.data;
}

async function getBrandProducts(id: string): Promise<AllProductData[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/products?brand=${id}`,
  );
  const json: AllProductsResponse = await res.json();
  return json.data;
}

export default async function BrandDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const brand = await getBrandDetails(id);
  const products = await getBrandProducts(id);

  return (
    <section className="bg-[#F8F9FA] min-h-screen pb-16">
      {/* Purple Gradient Hero Banner */}
      <div className="bg-linear-to-r from-[#7F22FE] via-[#8E51FF] to-[#C27AFF] text-white py-16 mb-12 overflow-hidden relative shadow-lg">
        <div className="container mx-auto px-4 md:px-8 xl:px-16 relative z-10">
          <nav className="flex items-center space-x-2 text-sm font-medium mb-8 opacity-90 transition-all">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/60">/</span>
            <Link href="/Brands" className="hover:text-white transition-colors">
              Brands
            </Link>
            <span className="text-white/60">/</span>
            <span className="text-white font-bold">{brand.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center gap-8 animate-fade-in-up">
            <div className="bg-white p-6 rounded-3xl shadow-2xl border border-white/20 w-32 h-32 md:w-40 md:h-40 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={brand.image}
                alt={brand.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="space-y-3">
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter drop-shadow-md">
                {brand.name}
              </h1>
              <p className="text-lg md:text-xl text-white/90 font-medium flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Explore {products.length} premium products
              </p>
            </div>
          </div>
        </div>

        {/* Abstract Background Design */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 -translate-y-1/3 blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full -translate-x-1/2 translate-y-1/2 blur-[80px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 xl:px-16">
        <div className="flex items-center justify-between mb-10 pb-4 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            Collection{" "}
            <span className="text-sm font-bold text-white bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] px-3 py-1 rounded-full uppercase shadow-sm transition-all hover:scale-105 hover:brightness-110">
              {brand.name}
            </span>
          </h2>
          <Link
            href="/Brands"
            className="text-sm font-bold text-[#8E51FF] hover:text-[#7F22FE] flex items-center gap-1 transition-all group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to All Brands
          </Link>
        </div>

        {/* Brand Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center bg-white rounded-3xl border-2 border-dashed border-gray-100 shadow-sm">
            <div className="bg-gray-50 p-6 rounded-full mb-6">
              <ShoppingBag className="w-16 h-16 text-gray-200" />
            </div>
            <h3 className="text-2xl font-black text-gray-400">
              No products found
            </h3>
            <p className="text-gray-400 mt-2 max-w-sm">
              We couldn&apos;t find any products specifically for this brand at
              the moment.
            </p>
            <Link
              href="/shop"
              className="mt-8 bg-[#8E51FF] text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
