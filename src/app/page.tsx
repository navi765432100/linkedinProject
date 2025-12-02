"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import LinkedInPage from "./pages/linkedinPage";

export default function Home() {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <LinkedInPage />
      </QueryClientProvider>
    </>
  );
}
