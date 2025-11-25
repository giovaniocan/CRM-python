"use client";

import { useEffect, useState } from "react";
import { getLowStockAlerts } from "@/lib/products";
import { getClientMetrics } from "@/lib/dashboard";
<<<<<<< HEAD
=======
import { listSellings } from "@/lib/sellings";
import { formatCurrencyBRL } from "@/lib/format";
import { useAuth } from "@/context/AuthContext";
>>>>>>> 54cea38 (feat/crud-sellings)

export default function HomePage() {
  // Estados
  const [lowStockCount, setLowStockCount] = useState(0);
  const [clientMetrics, setClientMetrics] = useState({ new_this_month: 0, total_clients: 0 });
<<<<<<< HEAD
  const [loading, setLoading] = useState(true);
=======
  const [todaySales, setTodaySales] = useState(0);
  const [todaySalesCount, setTodaySalesCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth(); // <--- Pegue o usuário logado

>>>>>>> 54cea38 (feat/crud-sellings)

  useEffect(() => {
    async function fetchAllData() {
      try {
        // Busca Produtos (Estoque) e Clientes em paralelo
<<<<<<< HEAD
        const [stockData, clientsData] = await Promise.all([
          getLowStockAlerts(),
          getClientMetrics()
=======
        const [stockData, clientsData, sellingsData] = await Promise.all([
          getLowStockAlerts(),
          getClientMetrics(),
          listSellings()
>>>>>>> 54cea38 (feat/crud-sellings)
        ]);

        setLowStockCount(stockData.count);
        setClientMetrics(clientsData);
<<<<<<< HEAD
=======
        const today = new Date();
        let countToday = 0;
        const totalToday = sellingsData.reduce(
          (sum: number, selling: { created_at: string; total: any }) => {
            const createdAt = new Date(selling.created_at);
            const isToday =
              createdAt.getFullYear() === today.getFullYear() &&
              createdAt.getMonth() === today.getMonth() &&
              createdAt.getDate() === today.getDate();
            if (!isToday) return sum;
            countToday += 1;
            return sum + Number(selling.total || 0);
          },
          0
        );
        setTodaySales(totalToday);
        setTodaySalesCount(countToday);
>>>>>>> 54cea38 (feat/crud-sellings)
        
      } catch (error) {
        console.error("Erro ao carregar dashboard:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAllData();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
<<<<<<< HEAD
        Bem-vindo ao Sistema, Falcao!
=======
        Bem-vindo ao Sistema, {user?.username}!
>>>>>>> 54cea38 (feat/crud-sellings)
      </h2>

      <p className="mb-6 text-gray-600">
        Aqui está um resumo atualizado da sua operação.
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        
<<<<<<< HEAD
        {/* Card 1: Vendas (ESTÁTICO - Em breve) */}
        <div className="rounded-lg border bg-gray-50 p-5 shadow-sm opacity-70">
          <div className="text-sm font-medium text-gray-500">Vendas (Hoje)</div>
          <div className="mt-2 text-3xl font-bold text-gray-400">
            --
          </div>
          <div className="mt-1 text-sm text-gray-400">
            Módulo em desenvolvimento
=======
        {/* Card 1: Vendas Hoje */}
        <div className="rounded-lg border bg-white p-5 shadow-sm">
          <div className="text-sm font-medium text-gray-500">Vendas (Hoje)</div>
          <div className="mt-2 text-3xl font-bold text-gray-900">
            {loading ? "..." : formatCurrencyBRL(todaySales)}
          </div>
          <div className="mt-1 text-sm text-gray-500">
            {loading
              ? "Calculando..."
              : `${todaySalesCount} venda${todaySalesCount === 1 ? "" : "s"} hoje`}
          </div>
          <div className="mt-1 text-xs text-gray-400">
            Atualizado às{" "}
            {new Date().toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
            })}
>>>>>>> 54cea38 (feat/crud-sellings)
          </div>
        </div>

        {/* Card 2: Clientes Novos (DINÂMICO) */}
        <div className="rounded-lg border bg-white p-5 shadow-sm">
          <div className="text-sm font-medium text-gray-500">
            Novos Clientes (Mês)
          </div>
          <div className="mt-2 text-3xl font-bold text-gray-900">
            {loading ? "..." : clientMetrics.new_this_month}
          </div>
          <div className="mt-1 text-sm text-gray-500">
            Total Geral: {loading ? "..." : clientMetrics.total_clients}
          </div>
        </div>

        {/* Card 3: Produtos Baixo Estoque (DINÂMICO) */}
        <div className="rounded-lg border bg-white p-5 shadow-sm">
          <div className="text-sm font-medium text-gray-500">
            Produtos com Baixo Estoque
          </div>
          <div className="mt-2 text-3xl font-bold text-gray-900">
            {loading ? "..." : lowStockCount}
          </div>
          <div className={`mt-1 text-sm ${
            !loading && lowStockCount > 0 ? 'text-red-600' : 'text-gray-500'
          }`}>
            {loading
              ? "Carregando..."
              : lowStockCount > 0
              ? "Requer atenção imediata"
              : "Estoque saudável"}
          </div>
        </div>

      </div>
    </div>
  );
}