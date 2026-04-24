import { toast } from "sonner";
import { RegisterResponse, User, UserDataType } from "./register";
import { handleUserRegister } from "./register.action";

export async function sendUserData(userData:UserDataType){
    
   const response = await handleUserRegister(userData)

   if(response === true) {
    toast.success('User Added Successfully' , 
        {
            position :"top-right"
        }
    )
    return true;
   } else {
    toast.error(response , {
        position:"top-right"
    })
    return false;
   }
}