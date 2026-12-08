import type { TranslateResponse } from "../types/sign";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

export async function translateTextToLibras(
  text: string
): Promise<TranslateResponse> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/translate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });
  } catch {
    throw new Error(
      `Não foi possível conectar à API (${API_BASE_URL}). Verifique se o backend está rodando.`
    );
  }

  if (!response.ok) {
    throw new Error(`A API respondeu com erro (${response.status}).`);
  }

  return response.json() as Promise<TranslateResponse>;
}
