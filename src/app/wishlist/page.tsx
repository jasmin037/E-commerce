export const dynamic = "force-dynamic";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { getWishlistItems } from "@/src/components/AddToWishlist/AddToWishlist.action";
import AddProductToCart from "@/src/components/AddProductToCart/AddProductToCart";
import RemoveFromWishlistButton from "@/src/components/AddToWishlist/RemoveFromWishlistButton";
import Link from "next/link";

export default async function page() {
  const { products } = await getWishlistItems();

  return (
    <div className="min-h-screen bg-gray-50/50 py-10">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="flex flex-col items-center mb-10">
          <h1 className="text-4xl md:text-5xl text-green-600 font-extrabold mb-2 tracking-tight">
            My Wishlist
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage your favorite items and add them to your cart.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {products && products.length > 0 ? (
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="w-[120px] font-semibold py-4">
                    Product
                  </TableHead>
                  <TableHead className="font-semibold py-4">Details</TableHead>
                  <TableHead className="font-semibold py-4">Price</TableHead>
                  <TableHead className="text-right font-semibold py-4">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product: any) => (
                  <TableRow
                    key={product._id}
                    className="hover:bg-gray-50/50 transition-colors group"
                  >
                    <TableCell className="py-6">
                      <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 p-2">
                        <img
                          src={product.imageCover}
                          alt={product.title}
                          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    </TableCell>
                    <TableCell className="py-6">
                      <Link
                        href={`/ProductDetails/${product._id}`}
                        className="font-bold text-gray-900 hover:text-green-600 transition-colors text-lg block max-w-xs truncate"
                      >
                        {product.title}
                      </Link>
                      <span className="text-sm text-muted-foreground bg-gray-100 px-2 py-1 rounded-md mt-2 inline-block">
                        {product.category?.name || "Product"}
                      </span>
                    </TableCell>
                    <TableCell className="py-6 font-bold text-lg text-primary">
                      {product.price}{" "}
                      <span className="text-sm font-medium">EGP</span>
                    </TableCell>
                    <TableCell className="py-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <AddProductToCart id={product._id} />
                        <RemoveFromWishlistButton id={product._id} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 px-4">
              <div className="bg-green-50 p-6 rounded-full mb-6">
                <svg
                  className="h-16 w-16 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Your wishlist is empty
              </h3>
              <p className="text-muted-foreground text-center max-w-xs mb-8">
                Looks like you haven't added any favorites yet. Start exploring
                our products!
              </p>
              <Link href="/">
                <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-bold transition-all transform active:scale-95 shadow-md shadow-green-100">
                  Shop Now
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
