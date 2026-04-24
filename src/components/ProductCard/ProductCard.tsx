import Image from "next/image";
import { Heart, Repeat, Eye, Star, Plus, Zap } from "lucide-react";

import Link from "next/link";
import { AllProductData } from "@/src/app/products.interface";
import { Button } from "../ui/button";
import AddProductToCart from "../AddProductToCart/AddProductToCart";
import AddToWishlist from "../AddToWishlist/AddToWishlist";

interface ProductCardProps {
  product: AllProductData;
}

export default function ProductCard({ product }: ProductCardProps) {
  // Function to render stars based on rating
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`h-4 w-4 ${
            i <= Math.floor(rating)
              ? "fill-yellow-400 text-yellow-400"
              : i - rating < 1
                ? "fill-yellow-400/50 text-yellow-400"
                : "text-gray-300"
          }`}
        />,
      );
    }
    return stars;
  };

  return (
    <div className="group relative flex flex-col h-full overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 transition-all hover:shadow-xl">
      <Link
        href={`/ProductDetails/${product._id}`}
        className="flex flex-col flex-1"
      >
        {/* Top Section: Image and Actions */}
        <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-gray-50">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-110"
          />

          {/* Floating Action Buttons */}
          <div className="absolute right-2 top-2 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <AddToWishlist id={product._id} variant="icon" />
            <Button
              size="icon"
              variant="secondary"
              className="h-9 w-9 rounded-full bg-white shadow-sm hover:bg-[#00BC7D] hover:text-white border-none"
            >
              <Repeat className="h-4 w-4" />
            </Button>

            <Button
              size="icon"
              variant="secondary"
              className="h-9 w-9 rounded-full bg-white shadow-sm hover:bg-[#00BC7D] hover:text-white border-none"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-1 flex-col justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-gray-500">
              {product.category?.name}
            </p>
            <h3 className="line-clamp-1 text-base font-semibold text-[#1E2939]">
              {product.title}
            </h3>

            {/* Ratings */}
            <div className="flex items-center gap-1">
              <div className="flex">{renderStars(product.ratingsAverage)}</div>
              <span className="text-xs text-gray-400 ml-1">
                {product.ratingsAverage} ({product.ratingsQuantity})
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Footer: Price and Add Button */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-lg font-bold text-[#1E2939]">
            {product.price} EGP
          </span>
          {product.priceAfterDiscount && (
            <span className="text-xs text-gray-400 line-through">
              {product.price + 50} EGP
            </span>
          )}
        </div>

        <AddProductToCart id={product._id} />
      </div>
    </div>
  );
}
