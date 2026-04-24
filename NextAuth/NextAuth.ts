import Credentials from "next-auth/providers/credentials";
import NextAuth, { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";

declare module "next-auth" {
  interface User {
    token: string;
  }
}

export const nextConfig: NextAuthConfig = {
  providers: [
    Credentials({
      name: "user login",
      credentials: {
        email: { type: "email" },
        password: { type: "password" },
      },
      authorize: async function (credentials) {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin`,
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
            },
            body: JSON.stringify(credentials),
          },
        );

        const responseData = await response.json();
        console.log(responseData);
        if (responseData.message === "success") {
          const { role, ...userData } = responseData;
          return userData;
        }

        return null;
      },
    }),
    Google,
    Facebook,
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    jwt: async function ({ user, token }: any) {
      if (user) {
        token.credentialsToken = user.token;
        token.name = user.user?.name || user.name || "";
      }
      return token;
    },
    session: async function ({ session, token }: any) {
      session.user.userTkn = token.credentialsToken;
      session.user.name = token.name;
      return session;
    },
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(nextConfig);
