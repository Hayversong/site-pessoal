export type Translate = <T>(english: T, portuguese: T) => T;
export const english: Translate = (en) => en;
export const portuguese: Translate = (_, pt) => pt;
