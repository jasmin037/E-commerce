"use server"

import { success } from "zod"
import { RegisterResponse, UserDataType } from "./register"
import { cookies } from "next/headers";

export async function handleUserRegister(userData:UserDataType): Promise<string | boolean>{
        // Map repassword to rePassword as required by the API
        const payload = {
            name: userData.name,
            email: userData.email,
            password: userData.password,
            rePassword: userData.repassword,
            phone: userData.phone
        };

        const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signup`,
            {
                method: "POST",
                headers:{
                    "content-type": "application/json"
                },
                body: JSON.stringify(payload)
            }
        )
        const data = await response.json();

        const cookie = await cookies();
        cookie.set("token", data.token , 
            {
                httpOnly: true,
                maxAge: 60 * 60 * 24 * 7,
                sameSite: "strict",
                
            }
        );

        if(data.message === "success"){
            return true
        }
        
        // Handle nested validation errors (array or object)
        if (data.errors) {
            if (Array.isArray(data.errors) && data.errors.length > 0) {
                return data.errors[0].msg;
            } else if (data.errors.msg) {
                return data.errors.msg;
            }
        }

        return data.message || "Registration failed";
}