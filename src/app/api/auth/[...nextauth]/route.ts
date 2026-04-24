import { nextConfig } from "@/NextAuth/NextAuth";
import NextAuth from "next-auth";

const {
  handlers: { GET, POST },
} = NextAuth(nextConfig);

export { GET, POST };
