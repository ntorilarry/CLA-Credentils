"use client";

import { Provider } from "react-redux";
import { store } from "@/core/store";
import { AuthProvider } from "@/utils/auth-context";
import { Toaster } from "react-hot-toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthProvider>
        <Toaster />
        {children}
      </AuthProvider>
    </Provider>
  );
}

