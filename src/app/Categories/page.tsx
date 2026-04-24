import { Category } from "@/src/app/products.interface";
import { LayoutGrid } from "lucide-react";
import Link from "next/link";

async function getCategories(): Promise<Category[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/categories`,
  );
  const json = await res.json();
  return json.data;
}

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <section className="bg-[#F8F9FA] min-h-screen pb-16">
      {/* Cyan/Teal Gradient Banner Section */}
      <div className="bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] text-white py-14 mb-10 overflow-hidden relative shadow-lg">
        <div className="container mx-auto px-4 md:px-8 xl:px-16 relative z-10">
          <nav className="flex items-center space-x-2 text-sm font-medium mb-6 opacity-80 transition-all">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/60">/</span>
            <span className="text-white font-bold">Categories</span>
          </nav>

          <div className="flex items-center gap-6 animate-fade-in-up">
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 shadow-xl shadow-black/5">
              <LayoutGrid className="w-10 h-10 text-white" strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight drop-shadow-sm">
                Shop By Category
              </h1>
              <p className="text-lg text-white/90 font-medium">
                Browse our selection by your favorite category
              </p>
            </div>
          </div>
        </div>
        {/* Abstract Decorative Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 xl:px-16">
        {/* Results Info */}
        <div className="mb-8 flex items-center justify-between">
          <div className="text-white font-bold uppercase tracking-wider text-xs bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] px-4 py-2 rounded-full shadow-md transition-all hover:scale-105 hover:brightness-110 select-none cursor-default">
            {categories?.length || 0} Main Categories
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
          {categories?.map((category) => (
            <Link
              key={category._id}
              href={`/Categories/${category._id}`}
              className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden block"
            >
              <div className="aspect-4/3 relative flex items-center justify-center overflow-hidden bg-gray-50 group-hover:bg-white transition-colors">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-6 text-center bg-white relative">
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#16A34A] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                <h3 className="font-ex-bold text-xl text-gray-800 transition-colors group-hover:text-[#16A34A] tracking-tight">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {(!categories || categories.length === 0) && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <LayoutGrid className="w-16 h-16 text-gray-200 mb-4" />
            <h3 className="text-xl font-bold text-gray-400">
              No categories found
            </h3>
          </div>
        )}
      </div>
    </section>
  );
}
