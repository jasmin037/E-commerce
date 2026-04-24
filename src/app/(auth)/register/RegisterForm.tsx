"use client";

import { Field, FieldError, FieldLabel } from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import AppButton from "@/src/components/shared/AppButton/AppButton";

import { Controller, useForm } from "react-hook-form";
import { sendUserData } from "./register.services";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import Link from "next/link";

import { useRouter } from "next/navigation";

const schema = zod.object({
name:zod.string().nonempty("Name is required"),
email:zod.string().regex(/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/ , "Enter Valid Email"),
password:zod.string().regex(/^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/ , "Enter Valid Password"),
repassword:zod.string(),
phone:zod.string().regex(/^01[0125][0-9]{8}$/ , "Must be Egyptain Number")

}).refine(function(data){
  return data.password === data.repassword
},
{
  path:["repassword"],
  error:"Password and confirm password must be same"
}
)

export default function RegisterForm() {
  const router = useRouter();
  const { handleSubmit, register, control, reset } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      repassword: "",
      phone: "",
    },
    resolver:zodResolver(schema)
  });

  const onSubmit = async (data: any) => {
    const success = await sendUserData(data);
    if (success) {
      reset();
      router.push("/login");
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create Your Account</h2>
        <p className="text-gray-500 mt-1 text-sm">Start your fresh journey with us today</p>
      </div>

      <div className="flex gap-4 mb-6">
        <button type="button" className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#EA4335" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/></svg>
          <span className="text-sm font-semibold text-gray-700">Google</span>
        </button>
        <button type="button" className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          <span className="text-sm font-semibold text-gray-700">Facebook</span>
        </button>
      </div>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">or</span>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="mb-5">
              <FieldLabel htmlFor={field.name} className="text-sm mb-1.5 inline-block text-gray-700">Name*</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="Enter your Name"
                autoComplete="off"
                type="text"
                className="focus-visible:ring-green-600 w-full"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="mb-5">
              <FieldLabel htmlFor={field.name} className="text-sm mb-1.5 inline-block text-gray-700">Email*</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="Enter your Email"
                autoComplete="off"
                type="email"
                className="focus-visible:ring-green-600 w-full"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="mb-5">
              <FieldLabel htmlFor={field.name} className="text-sm mb-1.5 inline-block text-gray-700">Password*</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="create a strong password"
                autoComplete="new-password"
                type="password"
                className="focus-visible:ring-green-600 w-full"
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="repassword"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="mb-5">
              <FieldLabel htmlFor={field.name} className="text-sm mb-1.5 inline-block text-gray-700">Confirm Password*</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="confirm your password"
                autoComplete="off"
                type="password"
                className="focus-visible:ring-green-600 w-full"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="phone"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="mb-5">
              <FieldLabel htmlFor={field.name} className="text-sm mb-1.5 inline-block text-gray-700">Phone Number*</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="+1 234 567 8900"
                autoComplete="off"
                type="tel"
                className="focus-visible:ring-green-600 w-full"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="flex items-start mt-4 mb-6 pt-2">
          <div className="flex items-center h-5">
            <input id="terms" type="checkbox" className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-600 mt-1" required />
          </div>
          <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
            I agree to the <Link href="#" className="text-green-600 hover:underline">Terms of Service</Link> and <Link href="#" className="text-green-600 hover:underline">Privacy Policy</Link> *
          </label>
        </div>

        <AppButton className="bg-green-600 hover:bg-green-700 w-full text-white font-semibold flex items-center justify-center gap-2" type="submit">
          <UserPlus className="w-5 h-5 text-current" /> Create My Account
        </AppButton>
      </form>
      
      <div className="mt-8 text-center text-sm text-gray-600">
        Already have an account? <Link href="/login" className="text-green-600 hover:text-green-700 font-semibold ml-1">Sign In</Link>
      </div>
    </div>
  );
}
