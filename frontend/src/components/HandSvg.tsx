import type { HandPose } from "../data/handPoses";

interface HandSvgProps {
  pose: HandPose;
}

interface FingerConfig {
  id: string;
  x: number;
  baseY: number;
  maxHeight: number;
  width: number;
  extension: number;
  angle: number;
}

export function HandSvg({ pose }: HandSvgProps) {
  const spread = pose.spread ?? 4;
  const wristRotate = pose.wristRotate ?? 0;
  const thumbAcross = pose.thumbAcross ?? 0.2;
  const motionClass =
    pose.motion && pose.motion !== "none" ? `motion-${pose.motion}` : "";

  const fingers: FingerConfig[] = [
    {
      id: "index",
      x: 76,
      baseY: 112,
      maxHeight: 72,
      width: 18,
      extension: pose.index,
      angle: -spread * 0.72,
    },
    {
      id: "middle",
      x: 99,
      baseY: 107,
      maxHeight: 80,
      width: 19,
      extension: pose.middle,
      angle: -spread * 0.15,
    },
    {
      id: "ring",
      x: 123,
      baseY: 112,
      maxHeight: 74,
      width: 18,
      extension: pose.ring,
      angle: spread * 0.45,
    },
    {
      id: "pinky",
      x: 145,
      baseY: 121,
      maxHeight: 60,
      width: 16,
      extension: pose.pinky,
      angle: spread * 0.95,
    },
  ];

  // Cálculo articulado do polegar (abertura + cruzamento sobre a palma)
  const thumbLength = 30 + pose.thumb * 26;
  const thumbAngle = -48 + thumbAcross * 92 + (1 - pose.thumb) * 16;
  const thumbOffsetX = thumbAcross * 22;
  const thumbOffsetY = thumbAcross * -10;

  return (
    <svg
      className={`hand-svg ${motionClass}`}
      viewBox="0 0 230 245"
      width="225"
      height="240"
      role="img"
      aria-label={`Mão sinalizando ${pose.label}`}
    >
      {/* Guias visuais sutis para sinais com movimento */}
      {(pose.motion === "wave" || pose.motion === "shake") && (
        <g className="motion-guide">
          <path d="M 38 74 Q 24 96 38 118" fill="none" />
          <path d="M 192 74 Q 206 96 192 118" fill="none" />
        </g>
      )}
      {pose.motion === "arc" && (
        <g className="motion-guide">
          <path d="M 164 62 C 194 74, 194 114, 158 124" fill="none" />
        </g>
      )}
      {(pose.motion === "nod" || pose.motion === "tap") && (
        <g className="motion-guide">
          <path d="M 54 44 L 54 64 M 48 58 L 54 64 L 60 58" fill="none" />
        </g>
      )}

      <g
        className="hand-wrist-group"
        style={{
          transform: `rotate(${wristRotate}deg)`,
          transformOrigin: "115px 188px",
        }}
      >
        {/* Antebraço / Pulso */}
        <rect
          x="88"
          y="174"
          width="54"
          height="56"
          rx="22"
          className="hand-skin-shadow"
        />

        {/* Dedos articulados (Indicador, Médio, Anelar, Mindinho) */}
        {fingers.map((finger) => {
          const currentHeight = 25 + finger.extension * (finger.maxHeight - 25);
          const y = finger.baseY - currentHeight + 14;
          const isBent = finger.extension < 0.65;
          const tipHeight = Math.max(15, currentHeight * 0.48);

          return (
            <g
              key={finger.id}
              className="hand-finger-group"
              style={{
                transform: `rotate(${finger.angle}deg)`,
                transformOrigin: `${finger.x + finger.width / 2}px ${finger.baseY}px`,
              }}
            >
              {/* Falange base */}
              <rect
                x={finger.x}
                y={y}
                width={finger.width}
                height={currentHeight}
                rx={finger.width / 2}
                className="hand-skin"
              />

              {/* Falange distal (ponta dobrada para frente quando flexionado) */}
              <rect
                x={finger.x + 1}
                y={isBent ? y + 3 : y}
                width={finger.width - 2}
                height={tipHeight}
                rx={(finger.width - 2) / 2}
                className={isBent ? "hand-finger-bent-tip" : "hand-finger-tip"}
              />

              {/* Dobra articular */}
              <line
                x1={finger.x + 4}
                y1={y + currentHeight * 0.48}
                x2={finger.x + finger.width - 4}
                y2={y + currentHeight * 0.48}
                className="hand-crease"
              />
            </g>
          );
        })}

        {/* Palma da mão */}
        <rect
          x="74"
          y="106"
          width="92"
          height="84"
          rx="34"
          className="hand-skin"
        />

        {/* Contorno tenar e linhas da palma */}
        <path
          d="M 88 138 Q 116 128 148 142"
          fill="none"
          className="hand-crease"
        />
        <path
          d="M 96 156 Q 118 152 140 162"
          fill="none"
          className="hand-crease-light"
        />

        {/* Polegar articulado */}
        <g
          className="hand-finger-group"
          style={{
            transform: `translate(${thumbOffsetX}px, ${thumbOffsetY}px) rotate(${thumbAngle}deg)`,
            transformOrigin: "80px 156px",
          }}
        >
          <rect
            x="58"
            y={156 - thumbLength}
            width="21"
            height={thumbLength}
            rx="10.5"
            className="hand-skin-thumb"
          />
          <line
            x1="63"
            y1={156 - thumbLength * 0.52}
            x2="74"
            y2={156 - thumbLength * 0.52}
            className="hand-crease"
          />
        </g>
      </g>
    </svg>
  );
}
