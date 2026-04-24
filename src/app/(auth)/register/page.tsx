import { Star, Truck, ShieldCheck } from "lucide-react";
import RegisterForm from "./RegisterForm";

export default function page() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Column */}
        <div className="flex flex-col space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to <span className="text-green-600">FreshCart</span>
            </h1>
            <p className="text-lg text-gray-600">
              Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="shrink-0 mt-1 h-10 w-10 border border-green-100 rounded-full bg-green-50 flex items-center justify-center">
                <Star className="h-5 w-5 text-green-600 fill-green-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Premium Quality</h3>
                <p className="mt-1 text-gray-600">Premium quality products sourced from trusted suppliers.</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="shrink-0 mt-1 h-10 w-10 border border-green-100 rounded-full bg-green-50 flex items-center justify-center">
                <Truck className="h-5 w-5 text-green-600 fill-green-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Fast Delivery</h3>
                <p className="mt-1 text-gray-600">Same-day delivery available in most areas</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="shrink-0 mt-1 h-10 w-10 border border-green-100 rounded-full bg-green-50 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-green-600 fill-green-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Secure Shopping</h3>
                <p className="mt-1 text-gray-600">Your data and payments are completely secure</p>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mt-8 max-w-md">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full overflow-hidden shrink-0">
                <img src="https://i.pravatar.cc/150?img=5" alt="Sarah Johnson" className="h-full w-full object-cover" />
              </div>
              <div className="ml-4">
                <h4 className="font-semibold text-gray-900">Sarah Johnson</h4>
                <div className="flex text-yellow-400 mt-1">
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                </div>
              </div>
            </div>
            <p className="text-gray-600 text-sm italic">
              "FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"
            </p>
          </div>
        </div>

        {/* Right Column (Form Container) */}
        <div>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}