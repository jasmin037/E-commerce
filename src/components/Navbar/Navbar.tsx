"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Truck,
  Gift,
  Phone,
  Mail,
  User,
  LogOut,
  Search,
  Headset,
  Heart,
  ShoppingCart,
  Menu,
  ChevronDown,
  Contact,
  UserPlus,
  LayoutGrid,
  X,
  Package,
  Settings,
} from "lucide-react";

import logo from "@/assets/images/FreshCart.svg";
import wishlist from "@/assets/images/Vector (1).svg";
import user from "@/assets/images/Vector (12).svg";
import cart from "@/assets/images/Component 1.svg";
import support from "@/assets/images/Vector (2).svg";
import logout from "@/assets/images/Vector (3).svg";
import phone from "@/assets/images/Vector (4).svg";
import truck from "@/assets/images/Vector (5).svg";
import gift from "@/assets/images/Vector (6).svg";
import userInfo from "@/assets/images/Vector (13).svg";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/Redux/store/store";
import { setCartCount } from "@/Redux/features/cart/cartSlice";
import {
  setWishlistCount,
  clearWishlist,
} from "@/Redux/features/wishlist/wishlistSlice";
import { clearCart } from "@/Redux/features/cart/cartSlice";
import { getCartItems } from "../AddProductToCart/AddProductToCart.action";
import { getWishlistItems } from "../AddToWishlist/AddToWishlist.action";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  const { data } = useSession();

  console.log(data);

  const router = useRouter();

  const dispatch = useDispatch();
  const cartCount = useSelector((state: RootState) => state.cart.cartCount);
  const wishlistCount = useSelector(
    (state: RootState) => state.wishlist.wishlistCount,
  );

  async function handleLogout() {
    await signOut({ redirect: false });
    dispatch(clearCart());
    dispatch(clearWishlist());
    router.push("/login");
  }

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push("/search");
    }
  };

  React.useEffect(() => {
    if (data) {
      getCartItems()
        .then((res) => {
          dispatch(setCartCount(res?.numOfCartItems || 0));
        })
        .catch((err) => console.error("Failed to get cart items:", err));

      getWishlistItems()
        .then((res) => {
          dispatch(setWishlistCount(res?.products?.length || 0));
        })
        .catch((err) => console.error("Failed to get wishlist items:", err));
    }
  }, [data, dispatch]);

  // React.useEffect(() => {
  //   const handleScroll = () => {
  //     setIsScrolled(window.scrollY > 40);
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-all duration-300 ${isScrolled ? "shadow-md" : "shadow-sm"}`}
    >
      {/* Top Bar - Hidden on mobile, visible on lg+ */}
      <div
        className={`hidden lg:flex justify-between items-center px-4 sm:px-6 lg:px-8 bg-gray-50/80 text-xs font-medium text-muted-foreground border-b border-gray-100 transition-all duration-300 ease-in-out overflow-hidden ${
          isScrolled ? "h-0 opacity-0 border-transparent" : "h-10 opacity-100"
        }`}
      >
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Image src={truck} alt="" width={16} height={16} />
            <span>Free Shipping on Orders 500 EGP</span>
          </div>
          <div className="flex items-center space-x-2">
            <Image src={gift} alt="" width={16} height={16} />
            <span>New Arrivals Daily</span>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4 pr-4 border-r border-gray-200">
            <div className="flex items-center space-x-1.5 transition-colors hover:text-green-600">
              <Image src={phone} alt="" width={14} height={14} />
              <span>+1 (800) 123-4567</span>
            </div>
            <div className="flex items-center space-x-1.5 transition-colors hover:text-green-600">
              <Mail className="w-3.5 h-3.5" />
              <span>support@freshcart.com</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {data ? (
              <div className="flex items-center space-x-4">
                <span className="flex items-center space-x-1 hover:text-green-600 transition">
                  <Image src={userInfo} alt="" width={14} height={14} />
                  <span>{data?.user?.name}</span>
                </span>
                <span
                  className="flex items-center space-x-1 hover:text-red-600 transition cursor-pointer"
                  onClick={handleLogout}
                >
                  <Image src={logout} alt="" width={14} height={14} />
                  <span>Sign Out</span>
                </span>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/login"
                  className="flex items-center space-x-1 hover:text-green-600 transition"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </Link>
                <Link
                  href="/register"
                  className="flex items-center space-x-1 hover:text-green-600 transition"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Sign Up</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      {/* Main Navbar Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? "h-16" : "h-16 md:h-24"}`}
        >
          {/* Logo - Always left */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src={logo}
                alt="FreshCart Logo"
                width={160}
                height={40}
                className="h-7 md:h-10 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Desktop Search (lg+ only) */}
          <form
            onSubmit={handleSearch}
            className="hidden lg:flex flex-1 max-w-sm xl:max-w-md mx-6"
          >
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 h-11 focus-visible:ring-green-500 rounded-full bg-gray-50 border-none shadow-inner font-medium text-sm"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 w-9 h-9 rounded-full bg-green-600 hover:bg-green-700 transition shadow-lg text-white"
              >
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </form>

          {/* Desktop Navigation Links (xl+) */}
          <nav className="hidden xl:flex items-center gap-6 font-semibold text-[15px]">
            <Link
              href="/"
              className="text-foreground/80 hover:text-green-600 transition-colors py-2 relative group uppercase tracking-wider"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              href="/shop"
              className="text-foreground/80 hover:text-green-600 transition-colors py-2 relative group uppercase tracking-wider"
            >
              Shop
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-foreground/80 hover:text-green-600 transition-colors py-2 group outline-none uppercase ">
                Categories{" "}
                <ChevronDown className="ml-1 w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-56 rounded-xl shadow-2xl border-gray-100 p-2 mt-2"
              >
                <DropdownMenuItem asChild>
                  <Link
                    href="/Categories"
                    className="flex items-center gap-2 cursor-pointer font-bold py-3 text-cyan-600 hover:bg-cyan-50 rounded-lg"
                  >
                    <LayoutGrid className="w-4 h-4" />
                    All Categories
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-1" />
                <DropdownMenuItem asChild>
                  <Link
                    href="/Categories/6439d5b10049ad7d483ef059"
                    className="cursor-pointer py-2.5 px-4 font-medium hover:bg-gray-50 rounded-lg"
                  >
                    Electronics
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/Categories/6439d58a0049ad7d483ef05a"
                    className="cursor-pointer py-2.5 px-4 font-medium hover:bg-gray-50 rounded-lg"
                  >
                    Woman&apos;s Fashion
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/Categories/6439d2d10049ad7d483ef055"
                    className="cursor-pointer py-2.5 px-4 font-medium hover:bg-gray-50 rounded-lg"
                  >
                    Men&apos;s Fashion
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link
              href="/Brands"
              className="text-foreground/80 hover:text-green-600 transition-colors py-2 relative group uppercase tracking-wider"
            >
              Brands
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center  gap-1 sm:gap-3">
            {/* Wishlist Icon */}
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="relative w-10 h-10 rounded-full hover:bg-green-50 hover:text-green-600 transition-all"
            >
              <Link href="/wishlist">
                <Image src={wishlist} alt="Wishlist" width={18} height={18} />
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center border-2 border-white">
                  {wishlistCount}
                </span>
              </Link>
            </Button>

            {/* Cart Icon */}
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="relative w-10 h-10 rounded-full hover:bg-green-50 hover:text-green-600 transition-all"
            >
              <Link href="/cart">
                <Image src={cart} alt="Cart" width={18} height={18} />
                <span className="absolute -top-0.5 -right-0.5 bg-green-600 text-white text-[10px] font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              </Link>
            </Button>

            {/* Profile/Auth (Desktop only) */}
            <div className="hidden md:flex items-center ml-2 border-l pl-4 border-gray-200">
              {data ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-10 h-10 rounded-full hover:bg-green-50 hover:text-green-600 transition-all focus-visible:ring-0 focus-visible:ring-offset-0 outline-none"
                    >
                      <Image src={user} alt="Profile" width={18} height={18} />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-64 rounded-2xl shadow-xl border border-gray-100 p-0 mt-3 bg-white hidden md:block"
                    sideOffset={8}
                  >
                    {/* Header */}
                    <div className="p-4 flex items-center space-x-4 bg-white/50 backdrop-blur-sm rounded-t-2xl">
                      <div className="w-12 h-12 rounded-full border-2 border-green-100 bg-green-50 flex items-center justify-center shrink-0">
                        <User className="w-6 h-6 text-green-600 stroke-[2.5]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[#1E293B] text-[15px] truncate">
                          {data?.user?.name || "User"}
                        </h4>
                      </div>
                    </div>
                    <DropdownMenuSeparator className="bg-gray-100 m-0" />

                    {/* Links */}
                    <div className="p-2 space-y-0.5">
                      <DropdownMenuItem
                        asChild
                        className="rounded-xl cursor-pointer focus:bg-gray-50 text-[#475569] transition-colors py-2.5 px-3"
                      >
                        <Link
                          href="/account"
                          className="flex items-center font-medium hover:text-[#1E293B]"
                        >
                          <User className="w-[18px] h-[18px] mr-3 text-slate-400 shrink-0" />{" "}
                          My Profile
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        asChild
                        className="rounded-xl cursor-pointer focus:bg-gray-50 text-[#475569] transition-colors py-2.5 px-3"
                      >
                        <Link
                          href="/allorders"
                          className="flex items-center font-medium hover:text-[#1E293B]"
                        >
                          <Package className="w-[18px] h-[18px] mr-3 text-slate-400 shrink-0" />{" "}
                          My Orders
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        asChild
                        className="rounded-xl cursor-pointer focus:bg-gray-50 text-[#475569] transition-colors py-2.5 px-3"
                      >
                        <Link
                          href="/wishlist"
                          className="flex items-center font-medium hover:text-[#1E293B]"
                        >
                          <Heart className="w-[18px] h-[18px] mr-3 text-slate-400 shrink-0" />{" "}
                          My Wishlist
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        asChild
                        className="rounded-xl cursor-pointer focus:bg-gray-50 text-[#475569] transition-colors py-2.5 px-3"
                      >
                        <Link
                          href="/account"
                          className="flex items-center font-medium hover:text-[#1E293B]"
                        >
                          <Contact className="w-[18px] h-[18px] mr-3 text-slate-400 shrink-0" />{" "}
                          Addresses
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        asChild
                        className="rounded-xl cursor-pointer focus:bg-gray-50 text-[#475569] transition-colors py-2.5 px-3"
                      >
                        <Link
                          href="/account"
                          className="flex items-center font-medium hover:text-[#1E293B]"
                        >
                          <Settings className="w-[18px] h-[18px] mr-3 text-slate-400 shrink-0" />{" "}
                          Settings
                        </Link>
                      </DropdownMenuItem>
                    </div>

                    <DropdownMenuSeparator className="bg-gray-100 m-0" />

                    <div className="p-2">
                      <DropdownMenuItem
                        onClick={handleLogout}
                        className="rounded-xl cursor-pointer text-red-600 focus:text-red-700 focus:bg-red-50 hover:bg-red-50 flex items-center py-2.5 px-3 font-semibold transition-colors outline-none"
                      >
                        <LogOut className="w-[18px] h-[18px] mr-3 text-red-600 shrink-0" />{" "}
                        Sign Out
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link href="/login">
                  <Button className="bg-green-600 hover:bg-green-700 text-white font-bold rounded-full px-6 transition-all shadow-md hover:shadow-green-100">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile Hamburger Menu Icon (Always right on mobile) */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden w-10 h-10 rounded-full hover:bg-gray-100 transition-all"
            >
              <Menu
                className={`w-6 h-6 transition-transform duration-300 ${isMobileMenuOpen ? "rotate-90 text-green-600" : "text-foreground"}`}
              />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Exact Match for Reference Design) */}
      <div
        className={`xl:hidden fixed inset-0 z-50 bg-white transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full bg-white overflow-y-auto">
          {/* Header section inside menu */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
              <Image
                src={logo}
                alt="FreshCart Logo"
                width={160}
                height={40}
                className="h-8 w-auto"
                priority
              />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-all flex items-center justify-center text-gray-500"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
              <span className="sr-only">Close Menu</span>
            </Button>
          </div>

          {/* Search bar inside menu */}
          <div className="px-6 pt-6 pb-2">
            <form onSubmit={handleSearch} className="relative w-full">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-6 pr-12 h-14 focus-visible:ring-green-500 bg-gray-50 border border-gray-100 rounded-2xl font-medium text-lg placeholder:text-gray-400"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-2 top-2 w-10 h-10 rounded-xl bg-green-600 hover:bg-green-700 text-white shadow-md transition-all active:scale-95"
              >
                <Search className="w-5 h-5" />
              </Button>
            </form>
          </div>

          <div className="px-6 flex flex-col pt-6 space-y-6">
            {/* Primary Navigation Links */}
            <nav className="flex flex-col space-y-5 text-[19px] font-semibold text-[#364153]">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-green-600 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-green-600 transition-colors"
              >
                Shop
              </Link>
              <Link
                href="/Categories"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-green-600 transition-colors"
              >
                Categories
              </Link>
              <Link
                href="/Brands"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-green-600 transition-colors"
              >
                Brands
              </Link>
            </nav>

            <div className="h-px bg-gray-100 my-2" />

            {/* Action Links (Wishlist & Cart) */}
            <div className="flex flex-col space-y-5">
              <Link
                href="/wishlist"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-full bg-green-50 flex items-center justify-center transition-colors group-hover:bg-green-100">
                  <Heart className="w-5.5 h-5.5 text-red-500" />
                </div>
                <span className="font-semibold text-lg text-[#364153]">
                  Wishlist
                </span>
              </Link>
              <Link
                href="/cart"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-full bg-green-50 flex items-center justify-center transition-colors group-hover:bg-green-100">
                  <ShoppingCart className="w-5.5 h-5.5 text-green-600" />
                </div>
                <span className="font-semibold text-lg text-[#364153]">
                  Cart
                </span>
              </Link>
            </div>

            <div className="h-px bg-gray-100 my-2" />

            {/* Auth Section */}
            <div className="pb-8">
              {data ? (
                <div className="flex flex-col space-y-6">
                  <div className="flex items-center space-x-3 py-1">
                    <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                      <User className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                        Welcome back!
                      </span>
                      <span className="font-bold text-lg text-[#364153]">
                        {data?.user?.name}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Link
                      href="/account"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full"
                    >
                      <Button
                        variant="outline"
                        className="w-full border-2 border-gray-100 font-bold h-14 rounded-2xl text-[#364153] hover:bg-gray-50 uppercase text-sm tracking-wide"
                      >
                        Profile
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      className="w-full border-2 border-red-50 font-bold h-14 rounded-2xl text-red-600 hover:bg-red-50 uppercase text-sm tracking-wide"
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      Logout
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <Link
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button className="w-full bg-[#16A34A] hover:bg-green-700 text-white font-bold h-14 rounded-2xl shadow-sm text-lg">
                      Sign In
                    </Button>
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button
                      variant="outline"
                      className="w-full border-2 border-[#16A34A] text-[#16A34A] font-bold h-14 rounded-2xl text-lg hover:bg-green-50"
                    >
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Support section (Matches "Need Help?" style) */}
            <div className="bg-[#F8FAFC] rounded-2xl p-6 flex items-center space-x-4 border border-gray-100 shadow-sm mt-auto mb-10">
              <div className="w-12 h-12 rounded-full bg-[#D1FAE5] flex items-center justify-center shadow-inner">
                <Headset className="w-6 h-6 text-[#059669]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[17px] font-bold text-[#1E293B]">
                  Need Help?
                </span>
                <span className="text-[#059669] font-bold text-base hover:underline cursor-pointer">
                  Contact Support
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar (Only visible when menu is CLOSED) */}
      {!isMobileMenuOpen && (
        <div className="lg:hidden px-4 md:px-8 py-3 bg-white border-b border-gray-100">
          <form
            onSubmit={handleSearch}
            className="relative w-full max-w-2xl mx-auto"
          >
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-12 h-11 focus-visible:ring-green-500 bg-gray-50 border-none shadow-inner rounded-full font-medium"
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-1 top-1 w-9 h-9 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-md"
            >
              <Search className="w-4 h-4" />
            </Button>
          </form>
        </div>
      )}
    </header>
  );
}
