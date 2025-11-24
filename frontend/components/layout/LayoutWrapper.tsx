"use client";

import { useState } from "react";
import { usePathname } from "next/navigation"; // Importe o usePathname
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname(); // Pega a rota atual

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Se for a página de login, retorna apenas o filho (a tela de login limpa)
  if (pathname === "/login") {
    return <>{children}</>;
  }

  // Se não for login, retorna o layout completo (Sidebar + Header + Conteúdo)
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onToggleSidebar={toggleSidebar} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
