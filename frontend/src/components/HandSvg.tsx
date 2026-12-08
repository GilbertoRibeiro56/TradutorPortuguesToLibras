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
  const motionClass =
    pose.motion && pose.motion !== "none" ? `motion-${pose.motion}` : "";

  const fingers: FingerConfig[] = [
    {
      id: "index",
      x: 78,
      baseY: 112,
      maxHeight: 68,
      width: 17,
      extension: pose.index,
      angle: -spread * 0.7,
    },
    {
      id: "middle",
      x: 100,
      baseY: 108,
      maxHeight: 76,
      width: 18,
      extension: pose.middle,
      angle: -spread * 0.15,
    },
    {
      id: "ring",
      x: 122,
      baseY: 112,
      maxHeight: 70,
      width: 17,
      extension: pose.ring,
      angle: spread * 0.45,
    },
    {
      id: "pinky",
      x: 143,
      baseY: 120,
      maxHeight: 56,
      width: 15,
      extension: pose.pinky,
      angle: spread * 0.95,
    },
  ];

  // Altura minima quando dobrado (24px) ate altura maxima quando estendido
  const thumbScale = 0.42 + pose.thumb * 0.58;
  const thumbAngle = -42 + (1 - pose.thumb) * 34;

  return (
    <svg
      className={`hand-svg ${motionClass}`}
      viewBox="0 0 220 240"
      width="210"
      height="230"
      role="img"
      aria-label={`Mão sinalizando ${pose.label}`}
    >
      <g
        className="hand-wrist-group"
        style={{
          transform: `rotate(${wristRotate}deg)`,
          transformOrigin: "110px 185px",
        }}
      >
        {/* Antebraco / Pulso */}
        <rect
          x="84"
          y="174"
          width="52"
          height="54"
          rx="20"
          className="hand-skin-shadow"
        />

        {/* Dedos (Indicador, Medio, Anelar, Mindinho) */}
        {fingers.map((finger) => {
          const currentHeight = 24 + finger.extension * (finger.maxHeight - 24);
          const y = finger.baseY - currentHeight + 14;

          return (
            <g
              key={finger.id}
              className="hand-finger-group"
              style={{
                transform: `rotate(${finger.angle}deg)`,
                transformOrigin: `${finger.x + finger.width / 2}px ${finger.baseY}px`,
              }}
            >
              <rect
                x={finger.x}
                y={y}
                width={finger.width}
                height={currentHeight}
                rx={finger.width / 2}
                className="hand-skin"
              />
              {/* Dobra articular sutil */}
              <line
                x1={finger.x + 4}
                y1={y + currentHeight * 0.45}
                x2={finger.x + finger.width - 4}
                y2={y + currentHeight * 0.45}
                className="hand-crease"
              />
            </g>
          );
        })}

        {/* Palma da mao */}
        <rect
          x="74"
          y="106"
          width="88"
          height="82"
          rx="32"
          className="hand-skin"
        />

        {/* Linha interna da palma */}
        <path
          d="M 90 142 Q 114 134 142 146"
          fill="none"
          className="hand-crease"
        />

        {/* Polegar */}
        <g
          className="hand-finger-group"
          style={{
            transform: `rotate(${thumbAngle}deg) scaleY(${thumbScale})`,
            transformOrigin: "78px 156px",
          }}
        >
          <rect
            x="56"
            y="112"
            width="20"
            height="54"
            rx="10"
            className="hand-skin-thumb"
          />
        </g>
      </g>
    </svg>
  );
}
