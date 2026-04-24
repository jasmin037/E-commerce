import { Mail, ArrowRight, Apple, Play, Star, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function Subscribtion() {
  return (
    <section className="container mx-auto px-4 py-16 md:px-8 xl:px-16">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#F0FDF8] p-8 md:p-12 lg:p-16">
        {/* Subtle Background Pattern/Glow */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#00BC7D]/5 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#00BC7D]/5 blur-3xl"></div>

        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left Side: Newsletter */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00BC7D] text-white shadow-lg shadow-[#00BC7D]/30">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#00BC7D]">
                  Newsletter
                </h4>
                <p className="text-xs text-gray-500">50,000+ subscribers</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1221] md:text-4xl lg:text-5xl">
                Get the Freshest Updates{" "}
                <span className="text-[#00BC7D]">Delivered Free</span>
              </h2>
              <p className="max-w-md text-lg text-gray-600">
                Weekly recipes, seasonal offers & exclusive member perks.
              </p>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-3">
              {[
                "Fresh Picks Weekly",
                "Free Delivery Codes",
                "Members-Only Deals",
              ].map((text) => (
                <div
                  key={text}
                  className="flex items-center gap-2 rounded-full border border-[#00BC7D]/10 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#00BC7D]" />
                  {text}
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="flex max-w-lg flex-col gap-3 sm:flex-row">
              <div className="relative grow">
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="h-14 w-full rounded-2xl border-none bg-white px-6 text-gray-900 shadow-sm transition-all focus:ring-2 focus:ring-[#00BC7D]/20"
                />
              </div>
              <button className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#00BC7D] px-8 font-bold text-white shadow-lg shadow-[#00BC7D]/30 transition-all hover:bg-[#009e69] hover:shadow-[#00BC7D]/40">
                Subscribe
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>

            <p className="text-xs text-gray-400">
              <span className="text-[#00BC7D]">*</span> Unsubscribe anytime. No spam, ever.
            </p>
          </div>

          {/* Right Side: Mobile App Card */}
          <div className="lg:pl-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0B1221] p-8 text-white shadow-2xl xl:p-12">
              {/* Card Glow Effect */}
              <div className="absolute right-0 top-0 h-32 w-32 bg-[#00BC7D]/20 blur-3xl"></div>
              
              <div className="relative space-y-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#00BC7D]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#00BC7D]">
                    <span className="h-2 w-2 rounded-full bg-[#00BC7D] animate-pulse"></span>
                    Mobile App
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="text-3xl font-bold leading-tight">
                    Shop Faster on Our App
                  </h3>
                  <p className="text-gray-400">
                    Get app-exclusive deals & 15% off your first order.
                  </p>
                </div>

                {/* App Buttons */}
                <div className="flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row">
                  <button className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-6 py-3 transition-colors hover:bg-white/10">
                    <Apple className="h-6 w-6" />
                    <div className="text-left">
                      <p className="text-[10px] uppercase text-gray-400">Download on</p>
                      <p className="text-base font-bold leading-none">App Store</p>
                    </div>
                  </button>
                  <button className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-6 py-3 transition-colors hover:bg-white/10">
                    <Play className="h-6 w-6" />
                    <div className="text-left">
                      <p className="text-[10px] uppercase text-gray-400">Get it on</p>
                      <p className="text-base font-bold leading-none">Google Play</p>
                    </div>
                  </button>
                </div>

                {/* Social Proof */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="flex text-yellow-500">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-400">
                    <span className="font-bold text-white">4.9</span> 100K+ downloads
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}