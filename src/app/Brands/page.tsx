import { Brand } from "@/src/app/products.interface";
import { Tag } from "lucide-react";
import Link from "next/link";

async function getBrands(): Promise<Brand[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/brands`);
  const json = await res.json();
  return json.data;
}

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <section className="bg-[#F8F9FA] min-h-screen pb-16">
      {/* Purple Gradient Banner Section */}
      <div className="bg-linear-to-r from-[#7F22FE] via-[#8E51FF] to-[#C27AFF] text-white py-14 mb-10 overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-8 xl:px-16 relative z-10">
          <nav className="flex items-center space-x-2 text-sm font-medium mb-6 opacity-80">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/60">/</span>
            <span className="text-white font-bold">Brands</span>
          </nav>

          <div className="flex items-center gap-6">
            <div className="bg-white/15 p-4 rounded-2xl backdrop-blur-md border border-white/20 shadow-xl shadow-black/5">
              <Tag className="w-10 h-10 text-white" strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight drop-shadow-sm">
                Top Brands
              </h1>
              <p className="text-lg text-white/90 font-medium">
                Shop from your favorite brands
              </p>
            </div>
          </div>
        </div>
        {/* Subtle Decorative Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 xl:px-16">
        {/* Results Info */}
        <div className="mb-8 flex items-center justify-between">
          <div className="text-white font-bold uppercase tracking-wider text-xs bg-linear-to-r from-[#7F22FE] via-[#8E51FF] to-[#C27AFF] px-4 py-2 rounded-full shadow-md transition-all hover:scale-105 hover:brightness-110 select-none cursor-default">
            Showing {brands?.length || 0} brands
          </div>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {brands?.map((brand) => (
            <Link
              key={brand._id}
              href={`/Brands/${brand._id}`}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden block"
            >
              <div className="aspect-square relative flex items-center justify-center p-6 bg-gray-50/50 group-hover:bg-white transition-colors">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4 text-center border-t border-gray-50 bg-white">
                <h3 className="font-bold text-gray-800 transition-colors group-hover:text-[#8E51FF] truncate uppercase tracking-wide text-xs">
                  {brand.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {(!brands || brands.length === 0) && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Tag className="w-16 h-16 text-gray-200 mb-4" />
            <h3 className="text-xl font-bold text-gray-400">No brands found</h3>
          </div>
        )}
      </div>
    </section>
  );
}
