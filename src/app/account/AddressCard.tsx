"use client";

import * as React from "react";
import {
  MapPin,
  PhoneCall,
  Building2,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { deleteAddressAction } from "./address.action";
import { toast } from "sonner";
import AddAddressModal from "./AddAddressModal";

interface Address {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}

interface AddressCardProps {
  address: Address;
  onSuccess?: () => void;
}

export default function AddressCard({ address, onSuccess }: AddressCardProps) {
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this address?")) return;

    setIsDeleting(true);
    const result = await deleteAddressAction(address._id);
    setIsDeleting(false);

    if (result.status === "success") {
      toast.success(result.message);
      onSuccess?.();
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="bg-white rounded-[32px] p-7 border border-gray-100 shadow-xl shadow-black/5 hover:shadow-black/10 transition-all group relative">
      <div className="flex gap-6">
        {/* Left Icon */}
        <div className="bg-[#16A34A]/5 p-4 rounded-2xl shrink-0 h-fit self-start">
          <MapPin className="w-8 h-8 text-[#16A34A]" strokeWidth={2.5} />
        </div>

        {/* Content */}
        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-2xl font-black text-gray-800 tracking-tight leading-tight mb-1">
              {address.name}
            </h3>
            <p className="text-gray-500 font-bold text-lg leading-snug">
              {address.details}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-gray-400 font-bold group/item">
              <PhoneCall className="w-5 h-5 group-hover/item:text-[#16A34A] transition-colors" />
              <span className="text-base tracking-tight">{address.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400 font-bold group/item">
              <Building2 className="w-5 h-5 group-hover/item:text-[#16A34A] transition-colors" />
              <span className="text-base tracking-tight">{address.city}</span>
            </div>
          </div>
        </div>

        {/* Actions - Top Right */}
        <div className="flex flex-col sm:flex-row gap-3 self-start">
          <AddAddressModal
            mode="edit"
            initialData={address}
            onSuccess={onSuccess}
            trigger={
              <button className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-[#16A34A]/10 hover:text-[#16A34A] transition-all shadow-sm border border-gray-100">
                <Pencil className="w-5 h-5" />
              </button>
            }
          />
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all shadow-sm border border-gray-100 disabled:opacity-50"
          >
            {isDeleting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Trash2 className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
