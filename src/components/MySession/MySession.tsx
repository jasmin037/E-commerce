import ReduxProvider from "@/Redux/ReduxProvider";
import { SessionProvider } from "next-auth/react";

export default function MySession({ children }: { children: React.ReactNode }) {
  return (
    <ReduxProvider>
      <SessionProvider>{children}</SessionProvider>
    </ReduxProvider>
  );
}

