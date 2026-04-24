export const dynamic = "force-dynamic";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { getCartItems } from "@/src/components/AddProductToCart/AddProductToCart.action";
import RemoveFromCartButton from "@/src/components/AddProductToCart/RemoveFromCartButton";
import CartUpdateQuantity from "@/src/components/AddProductToCart/CartUpdateQuantity";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";

export default async function page() {
  const { products, totalCartPrice, numOfCartItems } = await getCartItems();

  return (
    <div className="min-h-screen bg-gray-50/50 py-10">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="flex flex-col items-center mb-10 text-center">
          <h1 className="text-4xl md:text-5xl text-green-600 font-extrabold mb-3 tracking-tight">
            Review Your Cart
          </h1>
          <p className="text-muted-foreground text-lg max-w-md">
            You have {numOfCartItems} items in your shopping bag.{" "}
            {numOfCartItems > 0 ? "Let's get them home!" : "Start adding some!"}
          </p>
        </div>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Products Table */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <Table>
                  <TableHeader className="bg-gray-50">
                    <TableRow>
                      <TableHead className="w-[100px] font-semibold py-4">
                        Item
                      </TableHead>
                      <TableHead className="font-semibold py-4">
                        Product Details
                      </TableHead>
                      <TableHead className="font-semibold py-4">
                        Quantity
                      </TableHead>
                      <TableHead className="text-right font-semibold py-4">
                        Total
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((item: any) => (
                      <TableRow
                        key={item.product._id}
                        className="hover:bg-gray-50/50 transition-colors group"
                      >
                        <TableCell className="py-6">
                          <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 p-2">
                            <img
                              src={item.product.imageCover}
                              alt={item.product.title}
                              className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="py-6">
                          <div className="flex flex-col gap-1 max-w-[200px]">
                            <Link
                              href={`/ProductDetails/${item.product._id}`}
                              className="font-bold text-gray-900 hover:text-green-600 transition-colors truncate"
                            >
                              {item.product.title}
                            </Link>
                            <span className="text-xs text-muted-foreground bg-gray-100 px-2 py-0.5 rounded-full w-fit">
                              {item.product.category?.name || "Premium Item"}
                            </span>
                            <div className="mt-2">
                              <RemoveFromCartButton id={item.product._id} />
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-6">
                          <CartUpdateQuantity
                            id={item.product._id}
                            initialCount={item.count}
                          />
                        </TableCell>
                        <TableCell className="py-6 text-right">
                          <div className="font-bold text-lg text-primary">
                            {item.price * item.count}{" "}
                            <span className="text-sm font-medium">EGP</span>
                          </div>
                          <span className="text-xs text-muted-foreground block mt-1">
                            {item.price} EGP per unit
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-900">
                      {totalCartPrice} EGP
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Estimated Shipping</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax Estimate</span>
                    <span>0 EGP</span>
                  </div>
                  <div className="h-px bg-gray-100 my-4" />
                  <div className="flex justify-between items-baseline">
                    <span className="text-lg font-bold text-gray-900">
                      Order Total
                    </span>
                    <div className="text-right">
                      <span className="text-2xl font-extrabold text-green-600 block">
                        {totalCartPrice} EGP
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link href="/checkout" className="w-full block">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white h-14 rounded-xl text-lg font-bold shadow-lg shadow-green-100 group">
                      Checkout Now
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button
                      variant="ghost"
                      className="w-full text-muted-foreground hover:text-green-600 h-10"
                    >
                      Continue Shopping
                    </Button>
                  </Link>
                </div>

                <div className="mt-8 flex items-center justify-center gap-3 text-xs text-muted-foreground uppercase tracking-widest bg-gray-50 py-3 rounded-lg">
                  <span className="flex items-center gap-1">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                    Secure payment
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-20 flex flex-col items-center justify-center text-center">
            <div className="bg-green-50 p-6 rounded-full mb-8">
              <ShoppingBag
                className="h-16 w-16 text-green-600"
                strokeWidth={1.5}
              />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h2>
            <p className="text-muted-foreground text-lg max-w-sm mb-10">
              Looks like you haven't added anything to your bag yet. There are
              thousands of items waiting for you!
            </p>
            <Link href="/">
              <Button className="bg-green-600 hover:bg-green-700 text-white px-10 py-6 rounded-xl text-xl font-bold shadow-xl shadow-green-100 transition-all hover:-translate-y-1 active:translate-y-0">
                Explore Shop
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
