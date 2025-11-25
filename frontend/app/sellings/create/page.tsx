"use client";

import type { NewSelling } from "@/lib/definitions";
import { createSelling } from "@/lib/sellings";
import { ToastContainer, toast } from "react-toastify";
import SellingForm from "../components/SellingForm";
import "react-toastify/dist/ReactToastify.css";

export default function CreateSellingPage() {
  const handleCreate = async (data: NewSelling) => {
    await createSelling(data);
  };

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
        title="Nova Venda"
        subtitle="Preencha as informações para registrar uma nova venda."
        submitLabel="Finalizar Venda"
        onSubmit={handleCreate}
        successRedirect="/sellings/list"
        onSuccess={() => toast.success("Venda criada com sucesso!")}
      />
    </div>
  );
}

