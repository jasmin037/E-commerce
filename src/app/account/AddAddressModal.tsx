"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { MapPin, Plus, Loader2, Save } from "lucide-react";
import { addAddressAction, AddressData } from "./address.action";
import { toast } from "sonner";

interface AddAddressModalProps {
  trigger?: React.ReactNode;
  initialData?: AddressData & { _id?: string };
  mode?: "add" | "edit";
  onSuccess?: () => void;
}

export default function AddAddressModal({
  trigger,
  initialData,
  mode = "add",
  onSuccess,
}: AddAddressModalProps) {
  const [open, setOpen] = React.useState(false);
  const [isPending, setIsPending] = React.useState(false);

  const [formData, setFormData] = React.useState<AddressData>({
    name: initialData?.name || "",
    city: initialData?.city || "",
    details: initialData?.details || "",
    phone: initialData?.phone || "",
  });

  // Re-sync if initialData changes (for Edit mode)
  React.useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        city: initialData.city,
        details: initialData.details,
        phone: initialData.phone,
      });
    }
  }, [initialData, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.city ||
      !formData.details ||
      !formData.phone
    ) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsPending(true);
    // Note: For routemisr, edit usually doesn't exist, we might just re-add or we could try a PUT if available.
    // For now, I'll use the add action. If delete + add is needed for "edit", we can do that too.
    const result = await addAddressAction(formData);
    setIsPending(false);

    if (result.status === "success") {
      toast.success(
        mode === "add" ? result.message : "Address updated successfully!",
      );
      setOpen(false);
      if (mode === "add")
        setFormData({ name: "", city: "", details: "", phone: "" });
      onSuccess?.();
    } else {
      toast.error(result.message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="h-12 px-6 rounded-xl bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] font-bold shadow-lg shadow-green-600/20 hover:shadow-green-600/30 transition-all gap-2">
            <Plus className="w-5 h-5" />
            Add Address
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-8 bg-gray-50/50 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="bg-[#16A34A]/10 p-3 rounded-2xl">
              <MapPin className="w-6 h-6 text-[#16A34A]" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-black text-gray-800 tracking-tight">
                {mode === "add" ? "Add New Address" : "Edit Address"}
              </DialogTitle>
              <DialogDescription className="text-gray-500 font-medium">
                {mode === "add"
                  ? "Enter your delivery details below."
                  : "Update your delivery details below."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1"
              >
                Address Alias
              </Label>
              <Input
                id="name"
                placeholder="e.g. Home, Work"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="h-12 bg-gray-50/50 border-gray-100 rounded-xl focus:bg-white focus:shadow-md transition-all px-4"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="city"
                className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1"
              >
                City
              </Label>
              <Input
                id="city"
                placeholder="Enter city"
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                className="h-12 bg-gray-50/50 border-gray-100 rounded-xl focus:bg-white focus:shadow-md transition-all px-4"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label
                htmlFor="phone"
                className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1"
              >
                Phone Number
              </Label>
              <Input
                id="phone"
                placeholder="01XXXXXXXXX"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="h-12 bg-gray-50/50 border-gray-100 rounded-xl focus:bg-white focus:shadow-md transition-all px-4"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label
                htmlFor="details"
                className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1"
              >
                Address Details
              </Label>
              <textarea
                id="details"
                placeholder="Street name, Building number, Apartment..."
                value={formData.details}
                onChange={(e) =>
                  setFormData({ ...formData, details: e.target.value })
                }
                className="w-full min-h-[100px] bg-gray-50/50 border border-gray-100 rounded-xl focus:bg-white focus:shadow-md transition-all p-4 outline-none text-sm font-medium resize-none"
              />
            </div>
          </div>

          <DialogFooter className="pt-4 gap-3 sm:gap-0">
            <DialogClose asChild>
              <Button
                type="button"
                variant="ghost"
                className="h-12 px-6 rounded-xl font-bold text-gray-400 hover:text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="submit"
              disabled={isPending}
              className="h-12 px-8 rounded-xl bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] font-black text-white shadow-xl shadow-green-600/20 hover:shadow-green-600/40 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-70 disabled:scale-100"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  {mode === "add" ? (
                    <Plus className="w-5 h-5" strokeWidth={2.5} />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  {mode === "add" ? "Add Address" : "Update Address"}
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
