"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2, ShoppingCart, Save } from "lucide-react";
import { listClients } from "@/lib/clients";
import { listEmployees } from "@/lib/employees";
import { listProducts } from "@/lib/products";
import type { Client, Employee, Product, NewSelling } from "@/lib/definitions";
import { formatCurrencyBRL } from "@/lib/format";
import { toast } from "react-toastify";

type SellingItemForm = {
  product_id: number;
  quantity: number;
  price: number;
};

type SellingFormState = {
  client_id: number | "";
  employee_id: number | "";
  items: SellingItemForm[];
};

type SellingFormProps = {
  title: string;
  subtitle: string;
  submitLabel: string;
  onSubmit: (data: NewSelling) => Promise<void>;
  initialData?: SellingFormState;
  successRedirect?: string;
  onSuccess?: () => void;
};

export default function SellingForm({
  title,
  subtitle,
  submitLabel,
  onSubmit,
  initialData,
  successRedirect = "/sellings/list",
  onSuccess,
}: SellingFormProps) {
  const router = useRouter();
  const [clients, setClients] = useState<Client[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<SellingFormState>({
    client_id: "",
    employee_id: "",
    items: [],
  });

  const [currentItem, setCurrentItem] = useState<{
    product_id: number | "";
    quantity: number;
  }>({
    product_id: "",
    quantity: 1,
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const [clientsData, employeesData, productsData] = await Promise.all([
          listClients(),
          listEmployees(),
          listProducts(),
        ]);
        setClients(clientsData);
        setEmployees(employeesData);
        setProducts(productsData);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        toast.error("Erro ao carregar dados.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (initialData) {
      setFormData({
        client_id: initialData.client_id,
        employee_id:
          initialData.employee_id === "" ? "" : Number(initialData.employee_id),
        items: initialData.items.map((item) => ({
          ...item,
          price: Number(item.price),
        })),
      });
    }
  }, [initialData]);

  const getProduct = (productId: number) => {
    return products.find((p) => p.id === productId);
  };

  const getAvailableStock = (product: Product | undefined) => {
    if (!product) return 0;
    const legacyStock = (product as Product & { stock?: number }).stock;
    if (typeof legacyStock === "number") return legacyStock;
    return product.quantity_in_stock;
  };

  const addItem = () => {
    if (!currentItem.product_id || currentItem.quantity <= 0) {
      toast.error("Selecione um produto e informe a quantidade.");
      return;
    }

    const product = getProduct(Number(currentItem.product_id));
    if (!product) return;

    const available = getAvailableStock(product);

    // Calcula quantos itens deste produto já estão na venda
    const alreadyInCart = formData.items
      .filter((item) => item.product_id === Number(currentItem.product_id))
      .reduce((sum, item) => sum + item.quantity, 0);

    const totalRequested = alreadyInCart + currentItem.quantity;

    if (totalRequested > available) {
      toast.error(
        `Quantidade indisponível em estoque. Disponível: ${available}`
      );
      return;
    }

    const newItem: SellingItemForm = {
      product_id: Number(currentItem.product_id),
      quantity: currentItem.quantity,
      price: Number(product.price),
    };

    setFormData((prev) => ({
      ...prev,
      items: [...prev.items, newItem],
    }));

    setCurrentItem({ product_id: "", quantity: 1 });
  };

  const removeItem = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  const updateItemField = (
    index: number,
    field: keyof SellingItemForm,
    value: number
  ) => {
    if (field === "quantity") {
      const item = formData.items[index];
      const product = getProduct(item.product_id);
      if (!product) return;

      const available = getAvailableStock(product);

      // Calcula quantos itens deste produto já estão na venda (exceto o item atual)
      const alreadyInCart = formData.items
        .filter((it, i) => it.product_id === item.product_id && i !== index)
        .reduce((sum, it) => sum + it.quantity, 0);

      const totalRequested = alreadyInCart + value;

      if (value < 1) {
        toast.error("A quantidade deve ser pelo menos 1.");
        return;
      }

      if (totalRequested > available) {
        toast.error(
          `Quantidade indisponível em estoque. Disponível: ${available}`
        );
        return;
      }
    }

    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: field === "quantity" && value < 1 ? 1 : value,
            }
          : item
      ),
    }));
  };

  const calculateTotal = () => {
    return formData.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.client_id) {
      toast.error("Selecione o cliente.");
      return;
    }

    if (formData.items.length === 0) {
      toast.error("Adicione pelo menos um item à venda.");
      return;
    }

    setSubmitting(true);
    try {
      const sellingData: NewSelling = {
        client_id: Number(formData.client_id),
        employee_id:
          formData.employee_id === "" ? null : Number(formData.employee_id),
        items: formData.items,
      };

      await onSubmit(sellingData);
      onSuccess?.();
      router.push(successRedirect);
    } catch {
      toast.error("Erro ao salvar venda.");
    } finally {
      setSubmitting(false);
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
    <div className="">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => router.back()}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </button>

        <div className="mb-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-600">{subtitle}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-indigo-100 rounded-xl">
                <ShoppingCart className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Informações da Venda
                </h2>
                <p className="text-sm text-gray-500">
                  Cliente e funcionário responsável
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Cliente *
                </label>
                <select
                  value={formData.client_id}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFormData({
                      ...formData,
                      client_id: value === "" ? "" : Number(value),
                    });
                  }}
                  className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-gray-900 transition-all duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none hover:border-gray-300"
                  required
                >
                  <option value="">Selecione o cliente</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Funcionário (opcional)
                </label>
                <select
                  value={formData.employee_id}
                  onChange={(e) => {
                    const value = e.target.value;
                    setFormData({
                      ...formData,
                      employee_id: value === "" ? "" : Number(value),
                    });
                  }}
                  className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-gray-900 transition-all duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none hover:border-gray-300"
                >
                  <option value="">Sem funcionário responsável</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name} - {employee.department}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-indigo-100 rounded-xl">
                <Plus className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Adicionar Produtos
                </h2>
                <p className="text-sm text-gray-500">
                  Selecione os produtos e quantidades
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Produto
                </label>
                <select
                  value={currentItem.product_id}
                  onChange={(e) => {
                    const value = e.target.value;
                    setCurrentItem({
                      ...currentItem,
                      product_id: value === "" ? "" : Number(value),
                    });
                  }}
                  className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-gray-900 transition-all duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none hover:border-gray-300"
                >
                  <option value="">Selecione o produto</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} -{" "}
                      {formatCurrencyBRL(Number(product.price))} (Estoque:{" "}
                      {getAvailableStock(product)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Quantidade
                </label>
                <input
                  type="number"
                  min="1"
                  value={currentItem.quantity}
                  onChange={(e) =>
                    setCurrentItem({
                      ...currentItem,
                      quantity: parseInt(e.target.value) || 1,
                    })
                  }
                  className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-gray-900 transition-all duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 focus:outline-none hover:border-gray-300"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Adicionar Item
            </button>
          </div>

          {formData.items.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Itens da Venda
              </h3>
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
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {formData.items.map((item, index) => {
                      const product = getProduct(item.product_id);
                      return (
                        <tr key={`${item.product_id}-${index}`}>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {product?.name || "Produto não encontrado"}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">
                            <input
                              type="number"
                              min={1}
                              value={item.quantity}
                              onChange={(e) =>
                                updateItemField(
                                  index,
                                  "quantity",
                                  parseInt(e.target.value) || 1
                                )
                              }
                              className="w-24 rounded-lg border border-gray-300 px-2 py-1 text-sm focus:border-indigo-500 focus:outline-none"
                            />
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">
                            <input
                              type="number"
                              min={0}
                              step="0.01"
                              value={item.price}
                              onChange={(e) =>
                                updateItemField(
                                  index,
                                  "price",
                                  Number(e.target.value) || 0
                                )
                              }
                              className="w-32 rounded-lg border border-gray-300 px-2 py-1 text-sm focus:border-indigo-500 focus:outline-none"
                            />
                          </td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-900">
                            {formatCurrencyBRL(item.price * item.quantity)}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => removeItem(index)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-5 w-5 inline-block" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-gray-50">
                    <tr>
                      <td
                        colSpan={3}
                        className="px-4 py-3 text-right text-sm font-bold text-gray-900"
                      >
                        Total:
                      </td>
                      <td className="px-4 py-3 text-sm font-bold text-indigo-600">
                        {formatCurrencyBRL(calculateTotal())}
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-sm text-gray-500">
              <span className="font-medium">Dica:</span> Adicione os produtos
              desejados antes de finalizar a venda
            </div>

            <div className="flex gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => router.push("/sellings/list")}
                className="flex-1 sm:flex-none px-6 py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-gray-100"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={submitting || formData.items.length === 0}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="h-5 w-5" />
                {submitting ? "Salvando..." : submitLabel}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
