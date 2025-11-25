"use client";

import Link from "next/link";
import { ClipboardList, FilePlus2 } from "lucide-react";

export default function VendasPage() {
  return (
    <div className="mb-10">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Gestão de Vendas</h1>
        {/* <p className="text-gray-600 mt-1">
          Selecione uma opção abaixo para continuar o fluxo desejado.
        </p> */}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Link
          href="/sellings/list"
          className="group flex flex-col justify-between rounded-lg border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-indigo-600"
        >
          <div>
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <ClipboardList className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              Listar Vendas
            </h2>
            <p className="mt-2 text-gray-600">
              Visualizar, editar, remover e monitorar o histórico de vendas.
            </p>
          </div>
          <span className="mt-6 text-sm font-medium text-indigo-600 group-hover:underline">
            Acessar listagem &rarr;
          </span>
        </Link>

        <Link
          href="/sellings/create"
          className="group flex flex-col justify-between rounded-lg border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-indigo-600"
        >
          <div>
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <FilePlus2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              Cadastrar Nova Venda
            </h2>
            <p className="mt-2 text-gray-600">
              Registre rapidamente uma nova venda no sistema.
            </p>
          </div>
          <span className="mt-6 text-sm font-medium text-indigo-600 group-hover:underline">
            Iniciar registro &rarr;
          </span>
        </Link>
      </div>
    </div>
  );
}



