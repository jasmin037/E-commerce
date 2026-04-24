
import Image from "next/image"
import truck from "@/assets/images/Component 1 (1).svg"
import safe from "@/assets/images/Vector (7).svg"
import replay from "@/assets/images/Vector (8).svg"
import contact from "@/assets/images/Vector (9).svg"



export default function CardFeature() {
    return (
        <>
        <div className="w-full max-w-[1440px] mx-auto px-4 py-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl shadow-sm border border-gray-50 space-x-4 flex items-center bg-white hover:shadow-md transition-shadow">
                    <span className="bg-[#FEF2F2] p-3 rounded-full shrink-0">
                        <Image src={truck} alt="Free Shipping" />
                    </span>
                    <div>
                        <h6 className="font-bold text-gray-800">Free Shipping</h6>
                        <p className="font-medium text-[#6A7282] text-xs">On orders over 500 EGP</p>
                    </div>
                </div>
    
                <div className="p-6 rounded-2xl shadow-sm border border-gray-50 space-x-4 flex items-center bg-white hover:shadow-md transition-shadow">
                    <span className="bg-[#ECFDF5] p-3 rounded-full shrink-0">
                        <Image src={safe} alt="Secure Payment" />
                    </span>
                    <div>
                        <h6 className="font-bold text-gray-800">Secure Payment</h6>
                        <p className="font-medium text-[#6A7282] text-xs">100% secure transactions</p>
                    </div>
                </div>
    
                <div className="p-6 rounded-2xl shadow-sm border border-gray-50 space-x-4 flex items-center bg-white hover:shadow-md transition-shadow">
                    <span className="bg-[#F3F4F6] p-3 rounded-full shrink-0">
                        <Image src={replay} alt="Easy Returns" />
                    </span>
                    <div>
                        <h6 className="font-bold text-gray-800">Easy Returns</h6>
                        <p className="font-medium text-[#6A7282] text-xs">14-day return policy</p>
                    </div>
                </div>
    
                <div className="p-6 rounded-2xl shadow-sm border border-gray-50 space-x-4 flex items-center bg-white hover:shadow-md transition-shadow">
                    <span className="bg-[#F9FAFB] p-3 rounded-full shrink-0">
                        <Image src={contact} alt="24/7 Support" />
                    </span>
                    <div>
                        <h6 className="font-bold text-gray-800">24/7 Support</h6>
                        <p className="font-medium text-[#6A7282] text-xs">Dedicated support team</p>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}