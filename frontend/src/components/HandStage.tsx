import { resolveHandPose } from "../data/handPoses";
import type { SignToken } from "../types/sign";
import { HandSvg } from "./HandSvg";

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
  const { pose, isExact } = resolveHandPose(
    currentToken ? currentToken.value : null
  );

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
        <div className="svg-stage-content">
          <HandSvg pose={pose} />

          <div className="pose-caption">
            <strong className="pose-title">
              {currentToken ? currentToken.value : "Mão em repouso"}
            </strong>
            <p className="placeholder-meta">
              {currentToken
                ? `${pose.label} • origem: "${currentToken.source_word}"`
                : "Digite uma palavra ou frase para iniciar a animação"}
            </p>
            {currentToken && !isExact && (
              <span className="pose-warning">
                Pose específica ainda não cadastrada em handPoses.ts
              </span>
            )}
          </div>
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
