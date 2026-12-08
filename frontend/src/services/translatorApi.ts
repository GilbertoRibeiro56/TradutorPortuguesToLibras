import type { TranslateResponse } from "../types/sign";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "[http://192.168.2.21:8000](http://192.168.2.21:8000)";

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
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    throw new Error(
      `Falha ao conectar à API (${API_BASE_URL}): ${detail}`
    );
  }

  if (!response.ok) {
    throw new Error(`A API respondeu com erro (${response.status}).`);
  }

  return response.json() as Promise<TranslateResponse>;
}
