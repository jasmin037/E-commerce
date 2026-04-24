import { toast } from "sonner";
import { sendUserDataLogin } from "./Login.action";

export async function handleLogin(data:any){


    const message = await sendUserDataLogin(data)
    return message
}