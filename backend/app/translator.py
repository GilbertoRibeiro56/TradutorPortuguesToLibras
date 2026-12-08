import json
import re
import unicodedata
from pathlib import Path

from .schemas import SignToken

DATA_PATH = Path(__file__).resolve().parent / "data" / "dictionary.json"


def load_dictionary() -> dict[str, dict]:
    with DATA_PATH.open("r", encoding="utf-8") as file:
        return json.load(file)


DICTIONARY = load_dictionary()
LETTER_DURATION_MS = 450


def normalize_text(text: str) -> str:
    decomposed = unicodedata.normalize("NFD", text.lower())
    without_accents = "".join(
        char for char in decomposed if unicodedata.category(char) != "Mn"
    )
    cleaned = re.sub(r"[^a-z0-9\s]", " ", without_accents)
    return re.sub(r"\s+", " ", cleaned).strip()


def translate_to_libras_tokens(text: str) -> tuple[str, list[SignToken]]:
    normalized = normalize_text(text)
    if not normalized:
        return normalized, []

    words = normalized.split(" ")
    tokens: list[SignToken] = []
    i = 0

    while i < len(words):
        # Tenta casar expressao de 2 palavras primeiro (ex.: "tudo bem")
        if i + 1 < len(words):
            bigram = f"{words[i]} {words[i + 1]}"
            if bigram in DICTIONARY:
                entry = DICTIONARY[bigram]
                tokens.append(
                    SignToken(
                        type="sign",
                        value=entry["sign"],
                        duration_ms=entry["duration_ms"],
                        source_word=bigram,
                    )
                )
                i += 2
                continue

        word = words[i]
        if word in DICTIONARY:
            entry = DICTIONARY[word]
            tokens.append(
                SignToken(
                    type="sign",
                    value=entry["sign"],
                    duration_ms=entry["duration_ms"],
                    source_word=word,
                )
            )
        else:
            # Fallback para soletracao letra a letra
            for char in word:
                if char.isalnum():
                    tokens.append(
                        SignToken(
                            type="spell",
                            value=char.upper(),
                            duration_ms=LETTER_DURATION_MS,
                            source_word=word,
                        )
                    )
        i += 1

    return normalized, tokens
