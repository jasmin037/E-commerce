import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  CreditCard,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import logoFooter from "@/assets/images/freshcart-logo-49f1b44d.svg";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1221] pt-16 text-gray-400">
      <div className="container mx-auto px-4 md:px-8 xl:px-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-5">
          {/* Brand & Contact Section */}
          <div className="lg:col-span-2">
            <div className="mb-6 bg-white w-32 ">
              <Image src={logoFooter} alt="logo" />
            </div>

            <p className="mb-8 max-w-sm text-sm leading-relaxed text-gray-400">
              FreshCart is your one-stop destination for quality products. From
              fashion to electronics, we bring you the best brands at
              competitive prices with a seamless shopping experience.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm transition-colors hover:text-[#00BC7D]">
                <Phone className="h-4 w-4 text-[#00BC7D]" />
                <span>+1 (800) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm transition-colors hover:text-[#00BC7D]">
                <Mail className="h-4 w-4 text-[#00BC7D]" />
                <span>support@freshcart.com</span>
              </div>
              <div className="flex items-start gap-3 text-sm transition-colors hover:text-[#00BC7D]">
                <MapPin className="h-4 w-4 mt-1 text-[#00BC7D]" />
                <span>123 Commerce Street, New York, NY 10001</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, idx) => (
                <button
                  key={idx}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition-all hover:bg-[#00BC7D] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Links Sections */}
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Shop
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "All Products",
                "Categories",
                "Brands",
                "Electronics",
                "Men's Fashion",
                "Women's Fashion",
              ].map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="transition-colors hover:text-[#00BC7D]"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Account
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "My Account",
                "Order History",
                "Wishlist",
                "Shopping Cart",
                "Sign In",
                "Create Account",
              ].map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="transition-colors hover:text-[#00BC7D]"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">
              Support
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                "Contact Us",
                "Help Center",
                "Shipping Info",
                "Returns & Refunds",
                "Track Order",
              ].map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="transition-colors hover:text-[#00BC7D]"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 py-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <p className="text-sm">
              © {currentYear} FreshCart. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm">
                <CreditCard className="h-4 w-4" />
                <span>Visa</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CreditCard className="h-4 w-4" />
                <span>Mastercard</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CreditCard className="h-4 w-4" />
                <span>PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
