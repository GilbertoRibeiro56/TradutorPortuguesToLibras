import type { TranslateResponse } from "../types/sign";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

export async function translateTextToLibras(
  text: string
): Promise<TranslateResponse> {
  const response = await fetch(`${API_BASE_URL}/translate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error(`Erro na API (${response.status})`);
  }

  return response.json() as Promise<TranslateResponse>;
}
