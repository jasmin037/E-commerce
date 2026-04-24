import { auth } from "@/NextAuth/NextAuth";

export async function getUserToken() {
  try {
    const session = await auth();
    return (session?.user as any)?.userTkn;
  } catch (error) {
    console.error("Error getting session:", error);
    return undefined;
  }
}
