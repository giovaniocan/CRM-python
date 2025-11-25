import { API_URL, getAuthHeaders } from "./apiConfig";
import type { NewSelling } from "./definitions";

export async function createSelling(sellingData: NewSelling) {
  try {
    const response = await fetch(`${API_URL}/sellings/`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(sellingData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage =
        errorData.detail ||
        Object.values(errorData).flat().join(", ") ||
        "Erro ao criar venda";
      throw new Error(errorMessage);
    }
    return await response.json();
  } catch (error) {
    console.error("Erro ao criar venda:", error);
    throw error;
  }
}

export async function updateSelling(
  sellingId: number,
  sellingData: NewSelling
) {
  try {
    const response = await fetch(`${API_URL}/sellings/${sellingId}/`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(sellingData),
    });
    if (!response.ok) throw new Error("Erro ao atualizar venda");
    return await response.json();
  } catch (error) {
    console.error("Erro ao atualizar venda:", error);
    throw error;
  }
}

export async function deleteSelling(sellingId: number) {
  try {
    const response = await fetch(`${API_URL}/sellings/${sellingId}/`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Erro ao deletar venda");
    if (response.status === 204 || response.headers.get("Content-Length") === "0") {
      return null;
    }
    return await response.json();
  } catch (error) {
    console.error("Erro ao deletar venda:", error);
    throw error;
  }
}

export async function listSellings() {
  try {
    const response = await fetch(`${API_URL}/sellings/`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Erro ao buscar vendas");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar vendas:", error);
    throw error;
  }
}

export async function getSelling(sellingId: number) {
  try {
    const response = await fetch(`${API_URL}/sellings/${sellingId}/`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Erro ao buscar venda");
    return await response.json();
  } catch (error) {
    console.error("Erro ao buscar venda:", error);
    throw error;
  }
}



