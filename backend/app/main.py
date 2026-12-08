from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .schemas import TranslateRequest, TranslateResponse
from .translator import translate_to_libras_tokens

app = FastAPI(
    title="Tradutor PT-BR para Libras API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost",
        "capacitor://localhost",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def healthcheck() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/translate", response_model=TranslateResponse)
def translate(payload: TranslateRequest) -> TranslateResponse:
    normalized, tokens = translate_to_libras_tokens(payload.text)
    return TranslateResponse(
        original_text=payload.text,
        normalized_text=normalized,
        tokens=tokens,
    )
