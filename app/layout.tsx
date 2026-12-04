import type { Metadata } from "next";
import "@/app/globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import { MobileTabBar } from "@/components/tab/MobileTabBar";
//location Provider
import ConditionalLayout from "@/components/ConditionalLayout";

export const metadata: Metadata = {
  title: "GamingStore",
   description : ".فروشگاه انواع لوازم گیمینگ از گوشی گرفته تا لپ تاپ های بسیار خفن",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-[#080D18]">
        <AuthProvider>
          {/* <Navbar />
          {children}
          <MobileTabBar />
          <Footer /> */}
          <ConditionalLayout children={children}></ConditionalLayout>
        </AuthProvider>
      </body>
    </html>
  );
}