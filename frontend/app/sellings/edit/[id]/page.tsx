"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import SellingForm from "../../components/SellingForm";
import type { Selling } from "@/lib/definitions";
import { getSelling, updateSelling } from "@/lib/sellings";
import type { NewSelling } from "@/lib/definitions";
import "react-toastify/dist/ReactToastify.css";

type SellingFormState = {
  client_id: number;
  employee_id: number | "";
  items: {
    product_id: number;
    quantity: number;
    price: number;
  }[];
};

export default function EditSellingPage() {
  const params = useParams();
  const sellingId = Number(params?.id);
  const [initialData, setInitialData] = useState<SellingFormState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sellingId) {
      toast.error("Venda inválida.");
      return;
    }

    async function fetchSelling() {
      try {
        const selling: Selling = await getSelling(sellingId);
        setInitialData({
          client_id: selling.client.id,
          employee_id: selling.employee?.id ?? "",
          items: selling.items.map((item) => ({
            product_id: item.product.id,
            quantity: item.quantity,
            price: item.price,
          })),
        });
      } catch (error) {
        console.error("Erro ao carregar venda:", error);
        toast.error("Erro ao carregar venda.");
      } finally {
        setLoading(false);
      }
    }

    fetchSelling();
  }, [sellingId]);

  const handleUpdate = async (data: NewSelling) => {
    await updateSelling(sellingId, data);
  };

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

  if (!initialData) {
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
      <SellingForm
        title="Editar Venda"
        subtitle="Atualize as informações antes de salvar."
        submitLabel="Salvar Alterações"
        onSubmit={handleUpdate}
        initialData={initialData}
        successRedirect="/sellings/list"
        onSuccess={() => toast.success("Venda atualizada com sucesso!")}
      />
    </div>
  );
}

