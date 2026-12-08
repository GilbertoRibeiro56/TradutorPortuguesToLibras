import type { SignToken } from "../types/sign";

interface HandStageProps {
  currentToken: SignToken | null;
  currentIndex: number;
  totalTokens: number;
  isPlaying: boolean;
}

export function HandStage({
  currentToken,
  currentIndex,
  totalTokens,
  isPlaying,
}: HandStageProps) {
  return (
    <section className="hand-stage" aria-label="Palco de animação da mão">
      <div className="stage-header">
        <span className="stage-badge">
          {currentToken
            ? currentToken.type === "sign"
              ? "SINAL"
              : "SOLETRAR (DATILOLOGIA)"
            : "AGUARDANDO"}
        </span>
        {totalTokens > 0 && (
          <span className="stage-counter">
            {Math.min(currentIndex + 1, totalTokens)} / {totalTokens}
          </span>
        )}
      </div>

      <div className="stage-viewport">
        {/* Futuro ponto de montagem: Canvas 3D (Three.js) ou Mão 2D (SVG) */}
        <div className="placeholder-hand">
          <div className="placeholder-value">
            {currentToken ? currentToken.value : "—"}
          </div>
          <p className="placeholder-meta">
            {currentToken
              ? `Palavra origem: "${currentToken.source_word}" (${currentToken.duration_ms}ms)`
              : "Digite uma palavra ou frase para iniciar a sequência"}
          </p>
        </div>
      </div>

      <div className="stage-footer">
        <span>
          Status: {isPlaying ? "Reproduzindo sequência..." : "Pronto"}
        </span>
      </div>
    </section>
  );
}
