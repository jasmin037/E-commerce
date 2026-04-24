"use client";

import * as React from "react";
import Link from "next/link";
import {
  User,
  MapPin,
  Settings,
  Lock,
  Shield,
  Eye,
  EyeOff,
  ChevronRight,
  Phone,
  Mail,
  Save,
  Plus,
  Loader2,
} from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/src/components/ui/card";
import { toast } from "sonner";
import { cn } from "@/src/lib/utils";
import AddAddressModal from "./AddAddressModal";
import { getUserAddresses } from "./address.action";
import { changePasswordAction } from "./password.action";
import AddressCard from "./AddressCard";
import { getUserProfileAction, updateProfileAction } from "./profile.action";

type TabType = "settings" | "addresses";

export default function AccountPage() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = React.useState<TabType>("settings");
  const [addresses, setAddresses] = React.useState<any[]>([]);
  const [loadingAddresses, setLoadingAddresses] = React.useState(false);

  const [showCurrentPass, setShowCurrentPass] = React.useState(false);
  const [showNewPass, setShowNewPass] = React.useState(false);
  const [showConfirmPass, setShowConfirmPass] = React.useState(false);

  // Password Form State
  const [passwordData, setPasswordData] = React.useState({
    currentPassword: "",
    newPassword: "",
    rePassword: "",
  });
  const [changingPassword, setChangingPassword] = React.useState(false);

  // Form State
  const [profileData, setProfileData] = React.useState({
    fullName: session?.user?.name || "",
    email: session?.user?.email || "",
    phone: "",
  });
  const [loadingProfile, setLoadingProfile] = React.useState(true);
  const [updatingProfile, setUpdatingProfile] = React.useState(false);

  const fetchAddresses = React.useCallback(async () => {
    setLoadingAddresses(true);
    const result = await getUserAddresses();
    if (result.status === "success") {
      setAddresses(result.data);
    }
    setLoadingAddresses(false);
  }, []);

  const fetchProfile = React.useCallback(async () => {
    setLoadingProfile(true);
    const result = await getUserProfileAction();
    if (result.status === "success" && result.data) {
      setProfileData((prev) => ({
        ...prev,
        fullName: result.data.name || session?.user?.name || prev.fullName,
        email: result.data.email || session?.user?.email || prev.email,
        phone: result.data.phone || "",
      }));
    }
    setLoadingProfile(false);
  }, [session?.user]);

  React.useEffect(() => {
    if (activeTab === "addresses") {
      fetchAddresses();
    } else if (activeTab === "settings") {
      fetchProfile();
    }
  }, [activeTab, fetchAddresses, fetchProfile]);

  const handleProfileSave = async () => {
    if (!profileData.fullName || !profileData.email || !profileData.phone) {
      toast.error("Full name, email, and phone are required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(profileData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (profileData.phone.length < 8) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    setUpdatingProfile(true);
    const result = await updateProfileAction({
      name: profileData.fullName,
      email: profileData.email,
      phone: profileData.phone,
    });
    setUpdatingProfile(false);

    if (result.status === "success") {
      toast.success(result.message || "Profile updated successfully!");
    } else {
      toast.error(result.message || "Failed to update profile.");
    }
  };

  const handlePasswordChange = async () => {
    const { currentPassword, newPassword, rePassword } = passwordData;

    if (!currentPassword || !newPassword || !rePassword) {
      toast.error("All password fields are required.");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== rePassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setChangingPassword(true);
    const res = await changePasswordAction({
      currentPassword,
      password: newPassword,
      rePassword,
    });
    setChangingPassword(false);

    if (res.status === "success") {
      toast.success(res.message);
      setPasswordData({ currentPassword: "", newPassword: "", rePassword: "" });
      setTimeout(async () => {
        await signOut({ redirect: false });
        window.location.href = "/login";
      }, 1500);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-20">
      {/* Premium Green Header Banner */}
      <div className="bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] text-white py-16 mb-12 shadow-lg relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 xl:px-16 relative z-10">
          <nav className="flex items-center space-x-2 text-sm font-medium mb-8 opacity-90">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/60">/</span>
            <span className="text-white font-bold underline decoration-2 underline-offset-4 cursor-default">
              My Account
            </span>
          </nav>

          <div className="flex items-center gap-6 animate-fade-in-up">
            <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-md border border-white/30 shadow-2xl">
              <User className="w-12 h-12 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight drop-shadow-md">
                My Account
              </h1>
              <p className="text-lg text-white/90 font-medium">
                Manage your addresses and account settings
              </p>
            </div>
          </div>
        </div>

        {/* Abstract Background Design */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 -translate-y-1/3 blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 space-y-6">
            <Card className="rounded-3xl border-none shadow-xl shadow-black/5 overflow-hidden">
              <CardHeader className="bg-gray-50/50 pb-4">
                <CardTitle className="text-sm font-black uppercase tracking-widest text-gray-400">
                  My Account
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="flex flex-col">
                  {/* My Addresses Tab */}
                  <button
                    onClick={() => setActiveTab("addresses")}
                    className={cn(
                      "flex items-center justify-between px-6 py-4 transition-all group border-l-4",
                      activeTab === "addresses"
                        ? "bg-green-50/50 border-[#16A34A] text-[#16A34A]"
                        : "hover:bg-gray-50 border-transparent text-gray-600 hover:text-gray-900",
                    )}
                  >
                    <div className="flex items-center gap-4 font-bold">
                      <div
                        className={cn(
                          "p-2 rounded-xl transition-colors border",
                          activeTab === "addresses"
                            ? "bg-white shadow-sm border-[#16A34A]/10"
                            : "bg-gray-100 group-hover:bg-white border-transparent group-hover:border-gray-100",
                        )}
                      >
                        <MapPin className="w-5 h-5" />
                      </div>
                      My Addresses
                    </div>
                    <ChevronRight
                      className={cn(
                        "w-4 h-4 transition-colors",
                        activeTab === "addresses"
                          ? "text-[#16A34A] opacity-50"
                          : "text-gray-300 group-hover:text-gray-500",
                      )}
                    />
                  </button>

                  {/* Settings Tab */}
                  <button
                    onClick={() => setActiveTab("settings")}
                    className={cn(
                      "flex items-center justify-between px-6 py-4 transition-all group border-l-4",
                      activeTab === "settings"
                        ? "bg-green-50/50 border-[#16A34A] text-[#16A34A]"
                        : "hover:bg-gray-50 border-transparent text-gray-600 hover:text-gray-900",
                    )}
                  >
                    <div className="flex items-center gap-4 font-bold">
                      <div
                        className={cn(
                          "p-2 rounded-xl transition-colors border",
                          activeTab === "settings"
                            ? "bg-white shadow-sm border-[#16A34A]/10 font-black"
                            : "bg-gray-100 group-hover:bg-white border-transparent group-hover:border-gray-100",
                        )}
                      >
                        <Settings className="w-5 h-5" />
                      </div>
                      Settings
                    </div>
                    <ChevronRight
                      className={cn(
                        "w-4 h-4 transition-colors",
                        activeTab === "settings"
                          ? "text-[#16A34A] opacity-50 font-black"
                          : "text-gray-300 group-hover:text-gray-500",
                      )}
                    />
                  </button>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-8 animate-fade-in">
            {activeTab === "settings" ? (
              <>
                <div className="space-y-1">
                  <h2 className="text-3xl font-black text-gray-800 tracking-tight">
                    Account Settings
                  </h2>
                  <p className="text-gray-500 font-medium">
                    Update your profile information and change your password
                  </p>
                </div>

                {/* Profile Information Card */}
                <Card className="rounded-[40px] border border-gray-100 shadow-2xl shadow-black/5 overflow-hidden bg-white">
                  <CardHeader className="p-10 pb-6 border-b border-gray-50 bg-[#F8F9FA]/30">
                    <div className="flex items-center gap-5">
                      <div className="bg-[#16A34A]/10 p-4 rounded-2xl">
                        <User className="w-8 h-8 text-[#16A34A]" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl font-black text-gray-800">
                          Profile Information
                        </CardTitle>
                        <CardDescription className="text-gray-500 font-medium">
                          Update your personal details
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-10 space-y-10 relative">
                    {loadingProfile && (
                      <div className="absolute inset-0 z-10 bg-white/50 backdrop-blur-sm flex items-center justify-center rounded-b-[40px]">
                        <Loader2 className="w-10 h-10 text-[#16A34A] animate-spin" />
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label className="text-[13px] font-bold uppercase tracking-wider text-gray-400 ml-1">
                          Full Name
                        </Label>
                        <Input
                          placeholder="Enter your name"
                          value={profileData.fullName}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              fullName: e.target.value,
                            })
                          }
                          className="h-14 bg-gray-50/50 border-gray-100 rounded-2xl focus:bg-white focus:shadow-lg transition-all px-5 text-gray-700 font-medium"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[13px] font-bold uppercase tracking-wider text-gray-400 ml-1">
                          Email Address
                        </Label>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          value={profileData.email}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              email: e.target.value,
                            })
                          }
                          className="h-14 bg-gray-50/50 border-gray-100 rounded-2xl focus:bg-white focus:shadow-lg transition-all px-5 text-gray-700 font-medium"
                        />
                      </div>
                      <div className="space-y-3 md:col-span-2">
                        <Label className="text-[13px] font-bold uppercase tracking-wider text-gray-400 ml-1">
                          Phone Number
                        </Label>
                        <div className="relative">
                          <Input
                            type="tel"
                            placeholder="e.g. 01XXXXXXXXX"
                            value={profileData.phone}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                phone: e.target.value,
                              })
                            }
                            className="h-14 bg-gray-50/50 border-gray-100 rounded-2xl focus:bg-white focus:shadow-lg transition-all pl-12 pr-5 text-gray-700 font-medium"
                          />
                          <Phone className="w-5 h-5 text-gray-300 absolute left-4 top-1/2 -translate-y-1/2" />
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={handleProfileSave}
                      disabled={updatingProfile}
                      className="h-14 px-10 rounded-2xl bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] shadow-xl shadow-green-600/20 hover:shadow-green-600/30 transition-all font-black text-white gap-2 text-lg active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed border-none"
                    >
                      {updatingProfile ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Save className="w-5 h-5" />
                      )}
                      {updatingProfile ? "Saving..." : "Save Changes"}
                    </Button>

                    <div className="pt-10 border-t border-gray-50">
                      <h3 className="text-xl font-black text-gray-800 mb-6">
                        Account Information
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-5 bg-gray-50/50 rounded-2xl border border-gray-100">
                          <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">
                            User ID
                          </span>
                          <span className="text-gray-400 font-medium tracking-tighter">
                            --
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-5 bg-gray-50/50 rounded-2xl border border-gray-100">
                          <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">
                            Role
                          </span>
                          <Badge className="bg-[#16A34A]/10 text-[#16A34A] border-none px-4 py-1.5 rounded-xl font-black">
                            User
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Change Password Card */}
                <Card className="rounded-[40px] border border-gray-100 shadow-2xl shadow-black/5 overflow-hidden bg-white">
                  <CardHeader className="p-10 pb-6 border-b border-gray-50 bg-[#F8F9FA]/30">
                    <div className="flex items-center gap-5">
                      <div className="bg-[#E67E22]/10 p-4 rounded-2xl">
                        <Shield className="w-8 h-8 text-[#E67E22]" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl font-black text-gray-800">
                          Change Password
                        </CardTitle>
                        <CardDescription className="text-gray-500 font-medium">
                          Update your account password
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-10 space-y-8">
                    <div className="space-y-8">
                      <div className="space-y-3">
                        <Label className="text-[13px] font-bold uppercase tracking-wider text-gray-400 ml-1">
                          Current Password
                        </Label>
                        <div className="relative">
                          <Input
                            type={showCurrentPass ? "text" : "password"}
                            placeholder="Enter your current password"
                            value={passwordData.currentPassword}
                            onChange={(e) =>
                              setPasswordData({
                                ...passwordData,
                                currentPassword: e.target.value,
                              })
                            }
                            className="h-14 bg-gray-50/50 border-gray-100 rounded-2xl focus:bg-white focus:shadow-lg transition-all px-5 pr-14 text-gray-700 font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPass(!showCurrentPass)}
                            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                          >
                            {showCurrentPass ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[13px] font-bold uppercase tracking-wider text-gray-400 ml-1">
                          New Password
                        </Label>
                        <div className="relative">
                          <Input
                            type={showNewPass ? "text" : "password"}
                            placeholder="Enter your new password"
                            value={passwordData.newPassword}
                            onChange={(e) =>
                              setPasswordData({
                                ...passwordData,
                                newPassword: e.target.value,
                              })
                            }
                            className="h-14 bg-gray-50/50 border-gray-100 rounded-2xl focus:bg-white focus:shadow-lg transition-all px-5 pr-14 text-gray-700 font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPass(!showNewPass)}
                            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                          >
                            {showNewPass ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                        <p className="text-[11px] text-gray-400 font-bold italic ml-1">
                          Must be at least 6 characters
                        </p>
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[13px] font-bold uppercase tracking-wider text-gray-400 ml-1">
                          Confirm New Password
                        </Label>
                        <div className="relative">
                          <Input
                            type={showConfirmPass ? "text" : "password"}
                            placeholder="Confirm your new password"
                            value={passwordData.rePassword}
                            onChange={(e) =>
                              setPasswordData({
                                ...passwordData,
                                rePassword: e.target.value,
                              })
                            }
                            className="h-14 bg-gray-50/50 border-gray-100 rounded-2xl focus:bg-white focus:shadow-lg transition-all px-5 pr-14 text-gray-700 font-medium"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPass(!showConfirmPass)}
                            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors"
                          >
                            {showConfirmPass ? (
                              <EyeOff className="w-5 h-5" />
                            ) : (
                              <Eye className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={handlePasswordChange}
                      disabled={changingPassword}
                      className="h-14 px-10 rounded-2xl bg-linear-to-r from-[#E67E22] via-[#F39C12] to-[#F1C40F] shadow-xl shadow-orange-600/20 hover:shadow-orange-600/30 transition-all font-black text-white gap-2 text-lg active:scale-95 border-none disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {changingPassword ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Lock className="w-5 h-5" />
                      )}
                      {changingPassword ? "Changing..." : "Change Password"}
                    </Button>
                  </CardContent>
                </Card>
              </>
            ) : (
              /* My Addresses View */
              <div className="space-y-8 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h2 className="text-3xl font-black text-gray-800 tracking-tight">
                      My Addresses
                    </h2>
                    <p className="text-gray-500 font-medium">
                      Manage your saved delivery addresses
                    </p>
                  </div>
                  <AddAddressModal onSuccess={fetchAddresses} />
                </div>

                {loadingAddresses ? (
                  <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[40px] shadow-2xl shadow-black/5">
                    <Loader2 className="w-12 h-12 text-[#16A34A] animate-spin mb-4" />
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
                      Loading your addresses...
                    </p>
                  </div>
                ) : addresses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                    {addresses.map((addr) => (
                      <AddressCard
                        key={addr._id}
                        address={addr}
                        onSuccess={fetchAddresses}
                      />
                    ))}
                  </div>
                ) : (
                  /* Empty State Card */
                  <Card className="rounded-[40px] border-none shadow-2xl shadow-black/5 bg-white py-20 px-10 text-center">
                    <div className="flex flex-col items-center max-w-sm mx-auto">
                      <div className="bg-gray-50 p-8 rounded-full mb-8 shadow-inner">
                        <MapPin
                          className="w-16 h-16 text-gray-300"
                          strokeWidth={1.5}
                        />
                      </div>
                      <h3 className="text-2xl font-black text-gray-800 mb-3 tracking-tight">
                        No Addresses Yet
                      </h3>
                      <p className="text-gray-400 font-medium mb-10 leading-relaxed">
                        Add your first delivery address to make checkout faster
                        and easier.
                      </p>
                      <AddAddressModal
                        onSuccess={fetchAddresses}
                        trigger={
                          <Button className="h-14 px-8 rounded-2xl bg-linear-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] font-black text-lg shadow-xl shadow-green-600/20 hover:shadow-green-600/30 transition-all gap-3 active:scale-95">
                            <Plus className="w-6 h-6" />
                            Add Your First Address
                          </Button>
                        }
                      />
                    </div>
                  </Card>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
