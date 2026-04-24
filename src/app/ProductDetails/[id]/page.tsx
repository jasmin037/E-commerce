import Image from "next/image";

import { ShoppingCart, Zap, Heart } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import AddToWishlist from "@/src/components/AddToWishlist/AddToWishlist";
import ProductDetailsActions from "@/src/components/ProductDetailsActions/ProductDetailsActions";

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  async function getProductDetails(id: string) {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    );
    const data = await response.json();
    return data.data;
  }

  const { id } = await params;
  const product = await getProductDetails(id);

  return (
    <div className="container mx-auto py-10 px-4">
      <Card className="max-w-4xl mx-auto ">
        <div className="flex flex-col md:flex-row gap-6 p-6">
          {/* Product Image */}
          <div className="shrink-0 flex items-center justify-center md:w-1/2">
            <Image
              src={product.imageCover}
              alt={product.title}
              width={400}
              height={400}
              className="object-contain w-full h-auto max-h-[400px]"
              priority
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col flex-1">
            <CardHeader className="p-0 mb-4">
              <div className="flex items-center my-4 gap-2 mb-2">
                <Badge variant="secondary">{product.brand?.name}</Badge>
                <Badge variant="outline">{product.category?.name}</Badge>
              </div>
              <CardTitle className="text-3xl my-2 font-bold leading-tight">
                {product.title}
              </CardTitle>
              <CardDescription className="mt-2 my-2  font-medium text-muted-foreground">
                {product.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="p-0 flex-1">
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-yellow-400 text-lg">
                  {"★".repeat(Math.round(product.ratingsAverage ?? 0))}
                  {"☆".repeat(5 - Math.round(product.ratingsAverage ?? 0))}
                </span>
                <span className="text-sm text-muted-foreground">
                  ({product.ratingsQuantity} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-4">
                {product.priceAfterDiscount ? (
                  <>
                    <span className="text-3xl font-bold text-primary">
                      {product.priceAfterDiscount} EGP
                    </span>
                    <span className="text-lg line-through text-muted-foreground">
                      {" "}
                      {product.price} EGP
                    </span>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-primary">
                    {product.price} EGP
                  </span>
                )}
              </div>

              {/* Stock */}
              <p className="text-sm text-muted-foreground mb-4">
                {product.quantity > 0 ? (
                  <span className="text-green-600 font-medium">
                    ✓ In Stock ({product.quantity} available)
                  </span>
                ) : (
                  <span className="text-red-500 font-medium">
                    ✗ Out of Stock
                  </span>
                )}
              </p>

              <div className="flex items-center justify-between py-4">
                <span className="font-medium text-muted-foreground">
                  Total Price :
                </span>
                <span className="font-bold text-3xl text-[#16A34A]">
                  {product.price} EGP{" "}
                </span>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-4 pt-6">
              {/* second row buttons */}
              <ProductDetailsActions productId={id} />

              {/* wishlist */}
              <AddToWishlist id={id} />
            </CardFooter>
          </div>
        </div>
      </Card>
    </div>
  );
}
