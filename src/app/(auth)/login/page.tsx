import LoginForm from "./LoginForm";
import Image from "next/image";
import { Truck, ShieldCheck, Headphones } from "lucide-react";
import LoginImage from "@/assets/images/fresh vegetables and fruits shopping cart illustration, modern clean style, green theme.svg"

export default function page() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 bg-white">
      <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
        
        {/* LEFT SIDE: Illustration & Info */}
        <div className="order-2 lg:order-1 flex flex-col items-center text-center space-y-6 w-full mt-8 lg:mt-0">
          <div className="relative w-full max-w-[280px] md:max-w-[350px] lg:max-w-[500px] aspect-4/3">
            <Image
              src={LoginImage}
              alt="FreshCart Grocery"
              fill
              className="object-contain"
              priority
            />
          </div>
          
          <div className="space-y-3 max-w-md">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
              FreshCart - Your One-Stop <br className="hidden lg:block" /> Shop for Fresh Products
            </h1>
            <p className="text-gray-500 font-medium text-sm md:text-base">
              Join thousands of happy customers who trust FreshCart for their daily grocery needs
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-2">
            <div className="flex items-center gap-2 text-gray-600 font-medium text-sm md:text-base">
              <Truck className="w-5 h-5 text-green-600" />
              <span>Free Delivery</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 font-medium text-sm md:text-base">
              <ShieldCheck className="w-5 h-5 text-green-600" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 font-medium text-sm md:text-base">
              <Headphones className="w-5 h-5 text-green-600" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Form */}
        <div className="order-1 lg:order-2 flex justify-center w-full">
          <LoginForm />
        </div>

      </div>
    </div>
  );
}
