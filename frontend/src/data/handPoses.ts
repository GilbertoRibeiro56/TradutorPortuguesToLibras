export type HandMotion = "none" | "wave" | "nod" | "tap";

export interface HandPose {
  label: string;
  /** 0 (fechado) a 1 (totalmente estendido) */
  thumb: number;
  index: number;
  middle: number;
  ring: number;
  pinky: number;
  /** Abertura lateral dos dedos (graus) */
  spread?: number;
  /** Rotação do pulso (graus) */
  wristRotate?: number;
  /** Animação contínua durante o sinal */
  motion?: HandMotion;
}

export const NEUTRAL_POSE: HandPose = {
  label: "Repouso",
  thumb: 0.6,
  index: 0.7,
  middle: 0.7,
  ring: 0.7,
  pinky: 0.7,
  spread: 4,
  wristRotate: 0,
  motion: "none",
};

export const HAND_POSES: Record<string, HandPose> = {
  // Sinais cadastrados no backend
  OI: {
    label: "Oi",
    thumb: 1,
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    spread: 14,
    wristRotate: -8,
    motion: "wave",
  },
  TUDO_BEM: {
    label: "Tudo bem",
    thumb: 1,
    index: 0,
    middle: 0,
    ring: 0,
    pinky: 0,
    spread: 0,
    wristRotate: 12,
    motion: "nod",
  },
  OBRIGADO: {
    label: "Obrigado",
    thumb: 0.9,
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    spread: 2,
    wristRotate: -15,
    motion: "nod",
  },
  CASA: {
    label: "Casa",
    thumb: 0.7,
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    spread: 0,
    wristRotate: -32,
    motion: "tap",
  },

  // Amostra inicial do alfabeto manual (Datilologia)
  A: {
    label: "Letra A",
    thumb: 0.85,
    index: 0,
    middle: 0,
    ring: 0,
    pinky: 0,
    spread: 0,
    wristRotate: 0,
  },
  B: {
    label: "Letra B",
    thumb: 0.15,
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    spread: 2,
    wristRotate: 0,
  },
  C: {
    label: "Letra C",
    thumb: 0.65,
    index: 0.55,
    middle: 0.55,
    ring: 0.55,
    pinky: 0.55,
    spread: 3,
    wristRotate: -12,
  },
  D: {
    label: "Letra D",
    thumb: 0.35,
    index: 1,
    middle: 0.25,
    ring: 0.25,
    pinky: 0.25,
    spread: 0,
    wristRotate: 0,
  },
  E: {
    label: "Letra E",
    thumb: 0.25,
    index: 0.3,
    middle: 0.3,
    ring: 0.3,
    pinky: 0.3,
    spread: 0,
    wristRotate: 0,
  },
  I: {
    label: "Letra I",
    thumb: 0.3,
    index: 0,
    middle: 0,
    ring: 0,
    pinky: 1,
    spread: 4,
    wristRotate: 0,
  },
  L: {
    label: "Letra L",
    thumb: 1,
    index: 1,
    middle: 0,
    ring: 0,
    pinky: 0,
    spread: 12,
    wristRotate: 0,
  },
  O: {
    label: "Letra O",
    thumb: 0.5,
    index: 0.45,
    middle: 0.45,
    ring: 0.45,
    pinky: 0.45,
    spread: 0,
    wristRotate: -6,
  },
  S: {
    label: "Letra S",
    thumb: 0.2,
    index: 0,
    middle: 0,
    ring: 0,
    pinky: 0,
    spread: 0,
    wristRotate: 0,
  },
  U: {
    label: "Letra U",
    thumb: 0.25,
    index: 1,
    middle: 1,
    ring: 0,
    pinky: 0,
    spread: 0,
    wristRotate: 0,
  },
  V: {
    label: "Letra V",
    thumb: 0.25,
    index: 1,
    middle: 1,
    ring: 0,
    pinky: 0,
    spread: 14,
    wristRotate: 0,
  },
  Y: {
    label: "Letra Y",
    thumb: 1,
    index: 0,
    middle: 0,
    ring: 0,
    pinky: 1,
    spread: 14,
    wristRotate: 0,
  },
};

export function resolveHandPose(tokenValue: string | null): {
  pose: HandPose;
  isExact: boolean;
} {
  if (!tokenValue) {
    return { pose: NEUTRAL_POSE, isExact: true };
  }

  const key = tokenValue.toUpperCase();
  if (HAND_POSES[key]) {
    return { pose: HAND_POSES[key], isExact: true };
  }

  // Fallback visual temporário para letras ainda não mapeadas
  return {
    pose: {
      ...NEUTRAL_POSE,
      label: `${key} (pose pendente)`,
      wristRotate: 6,
    },
    isExact: false,
  };
}
