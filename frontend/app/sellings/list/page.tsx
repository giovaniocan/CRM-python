"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, ShoppingCart, PencilLine, Eye } from "lucide-react";
import { listSellings, deleteSelling } from "@/lib/sellings";
import type { Selling } from "@/lib/definitions";
import { formatCurrencyBRL, formatDateTimeBR } from "@/lib/format";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SellingsListPage() {
  const [sellings, setSellings] = useState<Selling[]>([]);
  const [loading, setLoading] = useState(true);
  const [sellingToDelete, setSellingToDelete] = useState<Selling | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function fetchSellings() {
      try {
        const data = await listSellings();
        setSellings(data);
      } catch (error) {
        console.error("Erro ao buscar vendas:", error);
        toast.error("Erro ao buscar vendas.");
      } finally {
        setLoading(false);
      }
    }
    fetchSellings();
  }, []);

  const openDeleteModal = (selling: Selling) => {
    setSellingToDelete(selling);
  };

  const closeDeleteModal = () => {
    setSellingToDelete(null);
    setDeleting(false);
  };

  const handleDelete = async () => {
    if (!sellingToDelete) return;
    setDeleting(true);
    try {
      await deleteSelling(sellingToDelete.id);
      setSellings((prev) =>
        prev.filter((selling) => selling.id !== sellingToDelete.id)
      );
      toast.success("Venda excluída com sucesso!");
      closeDeleteModal();
    } catch (error) {
      console.error("Erro ao excluir venda:", error);
      toast.error("Erro ao excluir venda.");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Carregando...</div>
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

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Listar Vendas</h1>
          <p className="text-gray-600 mt-1">
            Visualize, filtre e gerencie todas as vendas registradas.
          </p>
        </div>
        <Link
          href="/sellings/create"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          <Plus className="h-4 w-4" />
          Nova Venda
        </Link>
      </div>

      {sellings.length === 0 ? (
        <div className="rounded-lg border bg-white shadow-sm p-12 text-center">
          <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nenhuma venda encontrada
          </h3>
          <p className="text-gray-500 mb-6">
            Comece criando sua primeira venda
          </p>
          <Link
            href="/sellings/create"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Nova Venda
          </Link>
        </div>
      ) : (
        <div className="rounded-lg border bg-white shadow-sm overflow-hidden">
          <table className="w-full table-auto">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Funcionário
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Itens
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sellings.map((selling) => (
                <tr key={selling.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    #{selling.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {selling.client.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {selling.employee?.name ?? "—"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {selling.items.length} item(s)
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {formatCurrencyBRL(Number(selling.total))}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDateTimeBR(selling.created_at)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/sellings/view/${selling.id}`}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <Eye className="h-5 w-5 inline-block" />
                      </Link>
                      <Link
                        href={`/sellings/edit/${selling.id}`}
                        className="text-indigo-600 hover:text-indigo-800"
                      >
                        <PencilLine className="h-5 w-5 inline-block" />
                      </Link>
                      <button
                        onClick={() => openDeleteModal(selling)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-5 w-5 inline-block" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sellingToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Confirmar exclusão
            </h2>
            <p className="text-gray-600 mb-6">
              Tem certeza de que deseja remover a venda #{sellingToDelete.id}? Essa
              ação não pode ser desfeita.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
                disabled={deleting}
              >
                Cancelar
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Removendo..." : "Remover"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

