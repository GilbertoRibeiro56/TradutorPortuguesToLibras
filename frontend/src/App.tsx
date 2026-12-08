import { useEffect, useState, type FormEvent } from "react";
import { HandStage } from "./components/HandStage";
import { translateTextToLibras } from "./services/translatorApi";
import type { SignToken } from "./types/sign";
import "./App.css";

const SPEEDS = [0.25, 0.5, 1, 1.5, 2] as const;
type PlaybackSpeed = (typeof SPEEDS)[number];

export function App() {
  const [text, setText] = useState("");
  const [tokens, setTokens] = useState<SignToken[]>([]);
  const [normalizedText, setNormalizedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (!isPlaying || isPaused || tokens.length === 0) {
      return;
    }

    if (currentIndex >= tokens.length) {
      setIsPlaying(false);
      setIsPaused(false);
      return;
    }

    const activeToken = tokens[currentIndex];
    const adjustedDuration = Math.max(
      180,
      Math.round(activeToken.duration_ms / speed)
    );

    const timer = window.setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, adjustedDuration);

    return () => window.clearTimeout(timer);
  }, [isPlaying, isPaused, currentIndex, tokens, speed]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setIsPlaying(false);
    setIsPaused(false);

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
      setTokens([]);
      setNormalizedText("");
    } finally {
      setIsLoading(false);
    }
  }

  function handleTogglePause() {
    if (!isPlaying) {
      return;
    }
    setIsPaused((prev) => !prev);
  }

  function handleReplay() {
    if (tokens.length === 0) {
      return;
    }
    setCurrentIndex(0);
    setIsPaused(false);
    setIsPlaying(true);
  }

  const currentToken =
    isPlaying && currentIndex < tokens.length ? tokens[currentIndex] : null;

  const statusLabel = isPlaying
    ? isPaused
      ? "Pausado"
      : `Reproduzindo (${speed}x)`
    : "Pronto";

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Português → Libras</h1>
        <p>MVP inicial: sinais cadastrados e datilologia automática (A–Z)</p>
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
          placeholder="Ex.: Bom dia, tudo bem? Casa"
          maxLength={300}
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading || !text.trim()}>
          {isLoading ? "Traduzindo..." : "Traduzir"}
        </button>
      </form>

      {error && <div className="error-box">{error}</div>}

      {!error && hasSearched && !isLoading && tokens.length === 0 && (
        <div className="empty-box">
          Nenhum sinal ou letra reconhecida para esse texto. Tente digitar
          letras ou palavras em português.
        </div>
      )}

      <HandStage
        currentToken={currentToken}
        currentIndex={currentIndex}
        totalTokens={tokens.length}
        statusLabel={statusLabel}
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

            <div className="controls-group">
              <div className="speed-group" role="group" aria-label="Velocidade">
                {SPEEDS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`speed-btn ${speed === option ? "active" : ""}`}
                    onClick={() => setSpeed(option)}
                  >
                    {option}x
                  </button>
                ))}
              </div>

              {isPlaying && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleTogglePause}
                >
                  {isPaused ? "Retomar" : "Pausar"}
                </button>
              )}

              <button
                type="button"
                className="secondary-btn"
                onClick={handleReplay}
                disabled={isPlaying && !isPaused}
              >
                Repetir
              </button>
            </div>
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
