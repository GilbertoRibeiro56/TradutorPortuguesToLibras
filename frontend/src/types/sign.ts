export type TokenType = "sign" | "spell";

export interface SignToken {
  type: TokenType;
  value: string;
  duration_ms: number;
  source_word: string;
}

export interface TranslateResponse {
  original_text: string;
  normalized_text: string;
  tokens: SignToken[];
}
