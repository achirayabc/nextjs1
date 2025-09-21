import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Portfolio TCAS",
  description: "ระบบจัดการ Portfolio TCAS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="bg-gray-50">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
