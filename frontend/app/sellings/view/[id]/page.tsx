"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import { getSelling } from "@/lib/sellings";
import type { Selling } from "@/lib/definitions";
import { formatCurrencyBRL, formatDateTimeBR } from "@/lib/format";
import { ArrowLeft, ShoppingCart, BadgeInfo } from "lucide-react";
import "react-toastify/dist/ReactToastify.css";

export default function ViewSellingPage() {
  const params = useParams();
  const router = useRouter();
  const sellingId = Number(params?.id);
  const [selling, setSelling] = useState<Selling | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sellingId) {
      toast.error("Venda inválida.");
      return;
    }

    async function fetchSelling() {
      try {
        const data = await getSelling(sellingId);
        setSelling(data);
      } catch (error) {
        console.error("Erro ao carregar venda:", error);
        toast.error("Erro ao carregar venda.");
      } finally {
        setLoading(false);
      }
    }

    fetchSelling();
  }, [sellingId]);

  if (!sellingId) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Venda não encontrada.</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Carregando venda...</div>
      </div>
    );
  }

  if (!selling) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Não foi possível carregar os dados.</div>
      </div>
    );
  }

  return (
    <div>
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </button>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">
          Venda #{selling.id}
        </h1>
        <p className="text-gray-600 mt-2">
          Registrada em {formatDateTimeBR(selling.created_at)}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-full bg-indigo-100 p-3 text-indigo-600">
                <ShoppingCart className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total da venda</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {formatCurrencyBRL(Number(selling.total))}
                </p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase">
                  Cliente
                </p>
                <p className="mt-1 text-gray-900">{selling.client.name}</p>
                <p className="text-sm text-gray-500">{selling.client.email}</p>
              </div>
              <div className="rounded-xl border p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase">
                  Funcionário
                </p>
                <p className="mt-1 text-gray-900">
                  {selling.employee?.name ?? "Não informado"}
                </p>
                <p className="text-sm text-gray-500">
                  {selling.employee?.department ?? "—"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-full bg-indigo-100 p-3 text-indigo-600">
                <BadgeInfo className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-900">Itens da venda</p>
                <p className="text-sm text-gray-500">
                  Detalhes dos produtos vendidos
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Produto
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Quantidade
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Preço Unit.
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Subtotal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {selling.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        <p className="font-medium">{item.product.name}</p>
                        <p className="text-xs text-gray-500">
                          {item.product.description}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {item.quantity}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {formatCurrencyBRL(Number(item.price))}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                        {formatCurrencyBRL(Number(item.subtotal))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Ações rápidas</p>
            <div className="mt-4 flex flex-col gap-3 md:flex-row">
              <Link
                href={`/sellings/edit/${selling.id}`}
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 md:flex-1"
              >
                Editar venda
              </Link>
              <button
                onClick={() => router.push("/sellings/list")}
                className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 md:flex-1"
              >
                Voltar à listagem
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

