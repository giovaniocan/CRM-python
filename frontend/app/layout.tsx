import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LayoutWrapper } from "@/components/layout/LayoutWrapper";
import { ToastProvider } from "@/context/ToastContext";
import { AuthProvider } from "@/context/AuthContext"; // 1. Importe o AuthProvider

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sistema de Vendas",
  description: "Sistema de Vendas ERP",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <ToastProvider>
          {/* 2. Envolva o LayoutWrapper com o AuthProvider */}
          <AuthProvider>
            <LayoutWrapper>{children}</LayoutWrapper>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
