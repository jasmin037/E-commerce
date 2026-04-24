"use server"

export async function sendUserDataLogin(data:any){
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin` , {
          method:"POST",
          headers:{
                    "content-type": "application/json"
                },
                body: JSON.stringify(data)
    },
    )

    const resData = await res.json();

    return resData.message;
}