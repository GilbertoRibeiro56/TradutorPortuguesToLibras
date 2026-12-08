import { useEffect, useState, type FormEvent } from "react";
import { HandStage } from "./components/HandStage";
import { translateTextToLibras } from "./services/translatorApi";
import type { SignToken } from "./types/sign";
import "./App.css";

export function App() {
  const [text, setText] = useState("");
  const [tokens, setTokens] = useState<SignToken[]>([]);
  const [normalizedText, setNormalizedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlaying || tokens.length === 0) {
      return;
    }

    if (currentIndex >= tokens.length) {
      setIsPlaying(false);
      return;
    }

    const activeToken = tokens[currentIndex];
    const timer = window.setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, activeToken.duration_ms);

    return () => window.clearTimeout(timer);
  }, [isPlaying, currentIndex, tokens]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    setIsLoading(true);
    setError(null);
    setIsPlaying(false);

    try {
      const data = await translateTextToLibras(trimmed);
      setNormalizedText(data.normalized_text);
      setTokens(data.tokens);
      setCurrentIndex(0);
      if (data.tokens.length > 0) {
        setIsPlaying(true);
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Não foi possível conectar ao backend.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleReplay() {
    if (tokens.length === 0) {
      return;
    }
    setCurrentIndex(0);
    setIsPlaying(true);
  }

  const currentToken =
    isPlaying && currentIndex < tokens.length ? tokens[currentIndex] : null;

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Português → Libras</h1>
        <p>MVP inicial: sinais cadastrados e datilologia automática</p>
      </header>

      <form className="translator-form" onSubmit={handleSubmit}>
        <label htmlFor="pt-input" className="sr-only">
          Texto em português
        </label>
        <input
          id="pt-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ex.: Oi, tudo bem? Casa"
          maxLength={300}
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading || !text.trim()}>
          {isLoading ? "Traduzindo..." : "Traduzir"}
        </button>
      </form>

      {error && <div className="error-box">{error}</div>}

      <HandStage
        currentToken={currentToken}
        currentIndex={currentIndex}
        totalTokens={tokens.length}
        isPlaying={isPlaying}
      />

      {tokens.length > 0 && (
        <section className="tokens-panel" aria-label="Sequência de sinais">
          <div className="tokens-header">
            <div>
              <strong>Sequência gerada</strong>
              {normalizedText && (
                <span className="normalized-hint">
                  {" "}
                  (normalizado: &ldquo;{normalizedText}&rdquo;)
                </span>
              )}
            </div>
            <button
              type="button"
              className="secondary-btn"
              onClick={handleReplay}
              disabled={isPlaying}
            >
              Repetir
            </button>
          </div>

          <div className="tokens-list">
            {tokens.map((token, index) => {
              const isActive = isPlaying && index === currentIndex;
              return (
                <span
                  key={`${token.type}-${token.value}-${index}`}
                  className={`token-chip ${token.type} ${
                    isActive ? "active" : ""
                  }`}
                >
                  {token.value}
                </span>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}

export default App;
