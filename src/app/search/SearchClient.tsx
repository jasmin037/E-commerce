"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  LayoutGrid,
  List,
  ChevronLeft,
  ChevronRight,
  Filter,
  X,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import {
  Category,
  Brand,
  AllProductData,
  AllProductsResponse,
} from "@/src/app/products.interface";
import ProductCard from "@/src/components/ProductCard/ProductCard";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import Link from "next/link";

interface SearchClientProps {
  initialCategories: Category[];
  initialBrands: Brand[];
  initialQuery: string;
}

export default function SearchClient({
  initialCategories,
  initialBrands,
  initialQuery,
}: SearchClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [products, setProducts] = useState<AllProductData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewType, setViewType] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("relevance");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      let url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/products?page=${currentPage}&limit=12`;

      if (query) url += `&keyword=${query}`;
      if (selectedCategories.length > 0)
        url += `&category=${selectedCategories.join(",")}`;
      if (selectedBrands.length > 0)
        url += `&brand=${selectedBrands.join(",")}`;
      if (minPrice) url += `&price[gte]=${minPrice}`;
      if (maxPrice) url += `&price[lte]=${maxPrice}`;

      if (sortBy === "price-low") url += "&sort=price";
      if (sortBy === "price-high") url += "&sort=-price";
      if (sortBy === "rating") url += "&sort=-ratingsAverage";

      const res = await fetch(url);
      const data: AllProductsResponse = await res.json();

      setProducts(data.data || []);
      setTotalPages(data.metadata?.numberOfPages || 1);
      setTotalResults(data.results || 0);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  }, [
    currentPage,
    query,
    selectedCategories,
    selectedBrands,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [fetchProducts]);

  const handleCategoryToggle = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
    setCurrentPage(1);
  };

  const handleBrandToggle = (id: string) => {
    setSelectedBrands((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id],
    );
    setCurrentPage(1);
  };

  const handlePriceQuickFilter = (max: string) => {
    setMinPrice("");
    setMaxPrice(max);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinPrice("");
    setMaxPrice("");
    setQuery("");
    setCurrentPage(1);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-20">
      <div className="container mx-auto px-4 md:px-8 xl:px-16 pt-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm font-medium mb-6 text-gray-400">
          <Link href="/" className="hover:text-[#00BC7D] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-600 font-bold">Search Results</span>
        </nav>

        {/* Global Search Bar */}
        <div className="mb-8 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search for products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-12 py-6 rounded-2xl border-none shadow-sm focus-visible:ring-[#00BC7D] bg-white text-lg"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 shrink-0 space-y-8">
            {/* Categories */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50">
              <h3 className="font-black text-gray-800 mb-6 flex items-center justify-between">
                Categories
                {selectedCategories.length > 0 && (
                  <button
                    onClick={() => setSelectedCategories([])}
                    className="text-[10px] text-red-500 font-bold uppercase tracking-widest hover:underline"
                  >
                    Clear
                  </button>
                )}
              </h3>
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {initialCategories.map((cat) => (
                  <label
                    key={cat._id}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat._id)}
                      onChange={() => handleCategoryToggle(cat._id)}
                      className="w-4 h-4 rounded border-gray-200 text-[#00BC7D] focus:ring-[#00BC7D] cursor-pointer"
                    />
                    <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors">
                      {cat.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50">
              <h3 className="font-black text-gray-800 mb-6">Price Range</h3>
              <div className="flex items-center gap-2 mb-6">
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase ml-2 mb-1 block">
                    Min (EGP)
                  </span>
                  <Input
                    type="number"
                    placeholder="0"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="h-10 rounded-xl border-gray-100 bg-gray-50 text-sm font-bold"
                  />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase ml-2 mb-1 block">
                    Max (EGP)
                  </span>
                  <Input
                    type="number"
                    placeholder="No limit"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="h-10 rounded-xl border-gray-100 bg-gray-50 text-sm font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["500", "1000", "5000", "10000"].map((max) => (
                  <button
                    key={max}
                    onClick={() => handlePriceQuickFilter(max)}
                    className={`text-[11px] font-bold py-2 rounded-xl border transition-all ${
                      maxPrice === max
                        ? "bg-[#00BC7D] text-white border-[#00BC7D]"
                        : "bg-white text-gray-500 border-gray-100 hover:border-[#00BC7D] hover:text-[#00BC7D]"
                    }`}
                  >
                    Under{" "}
                    {parseInt(max) < 1000 ? max : parseInt(max) / 1000 + "K"}
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50">
              <h3 className="font-black text-gray-800 mb-6 flex items-center justify-between">
                Brands
                {selectedBrands.length > 0 && (
                  <button
                    onClick={() => setSelectedBrands([])}
                    className="text-[10px] text-red-500 font-bold uppercase tracking-widest hover:underline"
                  >
                    Clear
                  </button>
                )}
              </h3>
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {initialBrands.map((brand) => (
                  <label
                    key={brand._id}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand._id)}
                      onChange={() => handleBrandToggle(brand._id)}
                      className="w-4 h-4 rounded border-gray-200 text-[#00BC7D] focus:ring-[#00BC7D] cursor-pointer"
                    />
                    <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors uppercase">
                      {brand.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full py-6 rounded-2xl border-dashed border-gray-200 text-gray-400 font-bold hover:bg-red-50 hover:text-red-500 hover:border-red-200"
              onClick={clearFilters}
            >
              Clear All Filters
            </Button>
          </aside>

          {/* Main Results Area */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 mb-8 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewType("grid")}
                  className={`p-2 rounded-xl transition-all ${viewType === "grid" ? "bg-[#00BC7D] text-white" : "text-gray-400 hover:bg-gray-100"}`}
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewType("list")}
                  className={`p-2 rounded-xl transition-all ${viewType === "list" ? "bg-[#00BC7D] text-white" : "text-gray-400 hover:bg-gray-100"}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-gray-400">
                  Sort by:
                </span>
                <select
                  className="bg-gray-50 border border-gray-100 text-sm font-bold text-gray-700 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-[#00BC7D]"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Results Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="h-96 bg-white rounded-3xl border border-gray-100"
                  />
                ))}
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex items-center justify-center gap-2">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((prev) => prev - 1)}
                      className="p-3 rounded-2xl bg-white border border-gray-100 text-gray-400 hover:text-[#00BC7D] hover:border-[#00BC7D] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-sm"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-2 mx-4">
                      {[...Array(totalPages)].map((_, i) => {
                        const pageNum = i + 1;
                        // Pagination logic: show first, last, and around current
                        if (
                          pageNum === 1 ||
                          pageNum === totalPages ||
                          (pageNum >= currentPage - 1 &&
                            pageNum <= currentPage + 1)
                        ) {
                          return (
                            <button
                              key={pageNum}
                              onClick={() => setCurrentPage(pageNum)}
                              className={`w-10 h-10 rounded-2xl font-black text-sm transition-all shadow-sm ${
                                currentPage === pageNum
                                  ? "bg-[#00BC7D] text-white"
                                  : "bg-white border border-gray-100 text-gray-500 hover:border-[#00BC7D] hover:text-[#00BC7D]"
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        } else if (
                          (pageNum === 2 && currentPage > 3) ||
                          (pageNum === totalPages - 1 &&
                            currentPage < totalPages - 2)
                        ) {
                          return (
                            <span
                              key={pageNum}
                              className="text-gray-300 font-bold px-1"
                            >
                              ...
                            </span>
                          );
                        }
                        return null;
                      })}
                    </div>

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((prev) => prev + 1)}
                      className="p-3 rounded-2xl bg-white border border-gray-100 text-gray-400 hover:text-[#00BC7D] hover:border-[#00BC7D] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-sm"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[40px] shadow-sm border border-gray-50 text-center px-6">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8">
                  <ShoppingBag className="w-10 h-10 text-gray-200" />
                </div>
                <h2 className="text-3xl font-black text-gray-800 mb-4">
                  No matching products
                </h2>
                <p className="text-gray-400 max-w-sm mb-8 font-medium">
                  We couldn't find any results for your current research. Try
                  adjusting your filters or search term.
                </p>
                <Button
                  onClick={clearFilters}
                  className="bg-linear-to-r from-[#00BC7D] to-[#059669] text-white px-10 py-7 rounded-2xl font-bold shadow-lg shadow-green-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                >
                  Clear All Filters <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Styles for custom scrollbar */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
      `}</style>
    </div>
  );
}
