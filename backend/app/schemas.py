from typing import Literal
from pydantic import BaseModel, Field


class TranslateRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=300, examples=["Oi, tudo bem? Libras"])


class SignToken(BaseModel):
    type: Literal["sign", "spell"]
    value: str
    duration_ms: int
    source_word: str


class TranslateResponse(BaseModel):
    original_text: str
    normalized_text: str
    tokens: list[SignToken]
