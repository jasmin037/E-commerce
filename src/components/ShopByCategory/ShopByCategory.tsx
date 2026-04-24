import Link from "next/link";
import arrow from "@/assets/images/Component 1 (2).svg";
import Image from "next/image";
import cat1 from "@/assets/images/1681511156008.png";
import cat2 from "@/assets/images/1681511179514.png";
import cat3 from "@/assets/images/1681511368164.png";
import cat4 from "@/assets/images/1681511392672.png";
import cat5 from "@/assets/images/1681511427130.png";
import cat6 from "@/assets/images/1681511818071.webp";
import cat7 from "@/assets/images/1681511452254.png";
import cat8 from "@/assets/images/1681511865180.webp";
import cat9 from "@/assets/images/1681511121316.webp";
import cat10 from "@/assets/images/image.jpeg";

export default function ShopByCategory() {
  return (
    <>
      <section className="bg-white py-12">
        <div className="w-full max-w-[1440px] mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-3">
              <div className="bg-linear-to-r from-[#00BC7D] to-[#007A55] h-8 w-1.5 rounded-3xl"></div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2939]">
                Shop By <span className="text-[#009966]">Category</span>
              </h2>
            </div>
            <Link
              href="/Categories"
              className="flex items-center gap-2 text-[#16A34A] font-bold hover:text-green-700 transition-colors group"
            >
              <span>View All Categories</span>
              <Image
                src={arrow}
                alt="arrow"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50">
              <Link href="/Categories/Music">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat10}
                    alt="Music"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                Music
              </p>
            </div>

            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50 cursor-pointer">
              <Link href="/Categories/Men">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat8}
                    alt="Men's Fashion"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                Men's Fashion
              </p>
            </div>

            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50 cursor-pointer">
              <Link href="/Categories/Women">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat6}
                    alt="Women's Fashion"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                Women's Fashion
              </p>
            </div>

            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50 cursor-pointer">
              <Link href="/Categories/SuperMarket">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat7}
                    alt="SuperMarket"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                SuperMarket
              </p>
            </div>

            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50 cursor-pointer">
              <Link href="/Categories/Baby&Toys">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat5}
                    alt="Baby & Toys"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                Baby & Toys
              </p>
            </div>

            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50 cursor-pointer">
              <Link href="/Categories/Homedevices">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat4}
                    alt="Home"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                Home
              </p>
            </div>

            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50 cursor-pointer">
              <Link href="/Categories/Books">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat3}
                    alt="Books"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                Books
              </p>
            </div>

            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50 cursor-pointer">
              <Link href="/Categories/Beauty&Health">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat2}
                    alt="Beauty & Health"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                Beauty & Health
              </p>
            </div>

            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50 cursor-pointer">
              <Link href="/Categories/Mobiles">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat1}
                    alt="Mobiles"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                Mobiles
              </p>
            </div>

            <div className="flex flex-col bg-gray-50/50 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl gap-4 items-center p-6 rounded-2xl border border-gray-100/50 cursor-pointer">
              <Link href="/Categories/Electronics">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <Image
                    src={cat9}
                    alt="Electronics"
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <p className="font-bold text-[#364153] text-sm sm:text-base text-center">
                Electronics
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
