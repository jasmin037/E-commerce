import { Flame, Sparkles, MoveRight } from "lucide-react";

const FruitOfferCard = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl p-6 sm:p-10 text-white shadow-xl bg-linear-to-r from-[#00BC7D] to-[#007A55] h-full flex flex-col justify-center">
      {/* Decorative Elements */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10 blur-xl" />
      <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />

      <div className="relative z-10 flex flex-col gap-4 sm:gap-6">
        {/* Badge */}
        <div className="flex w-fit items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest backdrop-blur-md">
          <Flame className="h-3.5 w-3.5" />
          Deal of the Day
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h3 className="text-3xl sm:text-4xl font-black leading-tight tracking-tight">
            Fresh Organic <br className="hidden sm:block" /> Fruits
          </h3>
          <p className="text-sm sm:text-base opacity-90 max-w-xs font-medium">
            Get up to 40% off on selected organic fruits from our farms.
          </p>
        </div>

        {/* Offer Info */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <span className="text-4xl font-black tracking-tighter">40% OFF</span>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold opacity-70 uppercase tracking-widest">
              Use code:
            </span>
            <span className="text-sm font-black text-white">ORGANIC40</span>
          </div>
        </div>

        {/* CTA Button */}
        <button className="group mt-2 flex w-full sm:w-fit items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm sm:text-base font-black transition-all hover:gap-4 text-[#007A55] shadow-lg shadow-black/5 active:scale-95 cursor-pointer">
          Shop Now
          <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

const VegetableOfferCard = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl p-6 sm:p-10 text-white shadow-xl bg-linear-to-r from-[#FFB800] to-[#FF8A00] h-full flex flex-col justify-center">
      {/* Decorative Elements */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10 blur-xl" />
      <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />

      <div className="relative z-10 flex flex-col gap-4 sm:gap-6">
        {/* Badge */}
        <div className="flex w-fit items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          New Arrivals
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h3 className="text-3xl sm:text-4xl font-black leading-tight tracking-tight">
            Exotic <br className="hidden sm:block" /> Vegetables
          </h3>
          <p className="text-sm sm:text-base opacity-90 max-w-xs font-medium">
            Discover our latest collection of premium vegetables today.
          </p>
        </div>

        {/* Offer Info */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <span className="text-4xl font-black tracking-tighter">25% OFF</span>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold opacity-70 uppercase tracking-widest">
              Use code:
            </span>
            <span className="text-sm font-black text-white">FRESH25</span>
          </div>
        </div>

        {/* CTA Button */}
        <button className="group mt-2 flex w-full sm:w-fit items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm sm:text-base font-black transition-all hover:gap-4 text-[#FF8A00] shadow-lg shadow-black/5 active:scale-95 cursor-pointer">
          Explore Now
          <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

export default function OfferCard() {
  return (
    <section className="bg-white py-12">
      <div className="w-full max-w-[1440px] mx-auto px-4">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <FruitOfferCard />
          <VegetableOfferCard />
        </div>
      </div>
    </section>
  );
}
