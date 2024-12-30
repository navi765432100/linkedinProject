"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Login from "./login/page";
import { useState } from "react";

export default function Home() {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Login />
      </QueryClientProvider>
    </>
  );
}
