export type HandMotion = "none" | "wave" | "nod" | "tap" | "shake" | "arc";

export interface HandPose {
  label: string;
  thumb: number;
  index: number;
  middle: number;
  ring: number;
  pinky: number;
  thumbAcross?: number;
  spread?: number;
  wristRotate?: number;
  motion?: HandMotion;
}

export const NEUTRAL_POSE: HandPose = {
  label: "Repouso",
  thumb: 0.65,
  index: 0.72,
  middle: 0.75,
  ring: 0.72,
  pinky: 0.68,
  thumbAcross: 0.15,
  spread: 5,
  wristRotate: 0,
  motion: "none",
};

export const HAND_POSES: Record<string, HandPose> = {
  OI: {
    label: "Oi",
    thumb: 1,
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    thumbAcross: 0,
    spread: 15,
    wristRotate: -6,
    motion: "wave",
  },
  TUDO_BEM: {
    label: "Tudo bem",
    thumb: 1,
    index: 0,
    middle: 0,
    ring: 0,
    pinky: 0,
    thumbAcross: 0,
    spread: 0,
    wristRotate: 14,
    motion: "nod",
  },
  BOM_DIA: {
    label: "Bom dia",
    thumb: 0.9,
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    thumbAcross: 0.1,
    spread: 4,
    wristRotate: -12,
    motion: "nod",
  },
  BOA_NOITE: {
    label: "Boa noite",
    thumb: 0.75,
    index: 0.85,
    middle: 0.85,
    ring: 0.85,
    pinky: 0.85,
    thumbAcross: 0.25,
    spread: 2,
    wristRotate: -26,
    motion: "nod",
  },
  OBRIGADO: {
    label: "Obrigado",
    thumb: 0.85,
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    thumbAcross: 0.15,
    spread: 2,
    wristRotate: -16,
    motion: "nod",
  },
  POR_FAVOR: {
    label: "Por favor",
    thumb: 0.85,
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    thumbAcross: 0.15,
    spread: 3,
    wristRotate: 10,
    motion: "tap",
  },
  SIM: {
    label: "Sim",
    thumb: 0.35,
    index: 0,
    middle: 0,
    ring: 0,
    pinky: 0,
    thumbAcross: 0.85,
    spread: 0,
    wristRotate: 0,
    motion: "nod",
  },
  NAO: {
    label: "Não",
    thumb: 0.35,
    index: 1,
    middle: 0.15,
    ring: 0,
    pinky: 0,
    thumbAcross: 0.6,
    spread: 4,
    wristRotate: 0,
    motion: "shake",
  },
  AJUDA: {
    label: "Ajuda",
    thumb: 1,
    index: 0.1,
    middle: 0.1,
    ring: 0.1,
    pinky: 0.1,
    thumbAcross: 0.1,
    spread: 2,
    wristRotate: -14,
    motion: "tap",
  },
  CASA: {
    label: "Casa",
    thumb: 0.8,
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    thumbAcross: 0.15,
    spread: 0,
    wristRotate: -34,
    motion: "tap",
  },
  A: { label: "Letra A", thumb: 0.9, index: 0, middle: 0, ring: 0, pinky: 0, thumbAcross: 0.25, spread: 0, wristRotate: 0 },
  B: { label: "Letra B", thumb: 0.35, index: 1, middle: 1, ring: 1, pinky: 1, thumbAcross: 0.9, spread: 1, wristRotate: 0 },
  C: { label: "Letra C", thumb: 0.72, index: 0.58, middle: 0.58, ring: 0.58, pinky: 0.58, thumbAcross: 0.15, spread: 3, wristRotate: -14 },
  D: { label: "Letra D", thumb: 0.55, index: 1, middle: 0.32, ring: 0.32, pinky: 0.32, thumbAcross: 0.65, spread: 0, wristRotate: 0 },
  E: { label: "Letra E", thumb: 0.35, index: 0.28, middle: 0.28, ring: 0.28, pinky: 0.28, thumbAcross: 0.85, spread: 0, wristRotate: 0 },
  F: { label: "Letra F", thumb: 0.65, index: 0.42, middle: 1, ring: 1, pinky: 1, thumbAcross: 0.55, spread: 9, wristRotate: 0 },
  G: { label: "Letra G", thumb: 0.82, index: 0.85, middle: 0, ring: 0, pinky: 0, thumbAcross: 0.2, spread: 4, wristRotate: -26 },
  H: { label: "Letra H", thumb: 0.6, index: 1, middle: 1, ring: 0, pinky: 0, thumbAcross: 0.45, spread: 3, wristRotate: -28 },
  I: { label: "Letra I", thumb: 0.4, index: 0, middle: 0, ring: 0, pinky: 1, thumbAcross: 0.75, spread: 4, wristRotate: 0 },
  J: { label: "Letra J", thumb: 0.4, index: 0, middle: 0, ring: 0, pinky: 1, thumbAcross: 0.75, spread: 4, wristRotate: -12, motion: "arc" },
  K: { label: "Letra K", thumb: 0.78, index: 1, middle: 0.8, ring: 0, pinky: 0, thumbAcross: 0.45, spread: 11, wristRotate: -16 },
  L: { label: "Letra L", thumb: 1, index: 1, middle: 0, ring: 0, pinky: 0, thumbAcross: 0, spread: 12, wristRotate: 0 },
  M: { label: "Letra M", thumb: 0.3, index: 0.32, middle: 0.32, ring: 0.32, pinky: 0, thumbAcross: 0.9, spread: 0, wristRotate: 16 },
  N: { label: "Letra N", thumb: 0.3, index: 0.32, middle: 0.32, ring: 0, pinky: 0, thumbAcross: 0.85, spread: 0, wristRotate: 16 },
  O: { label: "Letra O", thumb: 0.62, index: 0.48, middle: 0.48, ring: 0.48, pinky: 0.48, thumbAcross: 0.48, spread: 0, wristRotate: -8 },
  P: { label: "Letra P", thumb: 0.78, index: 1, middle: 0.8, ring: 0, pinky: 0, thumbAcross: 0.45, spread: 11, wristRotate: 34 },
  Q: { label: "Letra Q", thumb: 0.82, index: 0.85, middle: 0, ring: 0, pinky: 0, thumbAcross: 0.2, spread: 4, wristRotate: 34 },
  R: { label: "Letra R", thumb: 0.38, index: 1, middle: 0.92, ring: 0, pinky: 0, thumbAcross: 0.75, spread: -4, wristRotate: 0 },
  S: { label: "Letra S", thumb: 0.45, index: 0, middle: 0, ring: 0, pinky: 0, thumbAcross: 0.95, spread: 0, wristRotate: 0 },
  T: { label: "Letra T", thumb: 0.65, index: 0.36, middle: 0, ring: 0, pinky: 0, thumbAcross: 0.6, spread: 0, wristRotate: 0 },
  U: { label: "Letra U", thumb: 0.38, index: 1, middle: 1, ring: 0, pinky: 0, thumbAcross: 0.75, spread: 0, wristRotate: 0 },
  V: { label: "Letra V", thumb: 0.38, index: 1, middle: 1, ring: 0, pinky: 0, thumbAcross: 0.75, spread: 15, wristRotate: 0 },
  W: { label: "Letra W", thumb: 0.38, index: 1, middle: 1, ring: 1, pinky: 0, thumbAcross: 0.75, spread: 13, wristRotate: 0 },
  X: { label: "Letra X", thumb: 0.4, index: 0.56, middle: 0, ring: 0, pinky: 0, thumbAcross: 0.7, spread: 0, wristRotate: 0, motion: "tap" },
  Y: { label: "Letra Y", thumb: 1, index: 0, middle: 0, ring: 0, pinky: 1, thumbAcross: 0, spread: 14, wristRotate: 0 },
  Z: { label: "Letra Z", thumb: 0.4, index: 1, middle: 0, ring: 0, pinky: 0, thumbAcross: 0.75, spread: 0, wristRotate: -8, motion: "arc" },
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

  return {
    pose: {
      ...NEUTRAL_POSE,
      label: `${key} (pose pendente)`,
      wristRotate: 6,
    },
    isExact: false,
  };
}
