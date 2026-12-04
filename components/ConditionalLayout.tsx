// components/ConditionalLayout.tsx
"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import { MobileTabBar } from "@/components/tab/MobileTabBar";

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/private");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      {children}
      <MobileTabBar />
      <Footer />
    </>
  );
}