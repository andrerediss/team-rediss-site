/**
 * Years elapsed since André reached `startAge`, born April 6 of `birthYear`.
 * Used for "anos de artes marciais" (start age 10) and "anos como treinador" (start age 18).
 */
export function calcYears(birthYear: number, startAge: number): number {
  const today = new Date();
  const birthdayThisYear = new Date(today.getFullYear(), 3, 6);
  return today.getFullYear() - birthYear - startAge - (today < birthdayThisYear ? 1 : 0);
}

export const BIRTH_YEAR = 1989;
export const MARTIAL_ARTS_START_AGE = 10;
export const COACHING_START_AGE = 18;

/** Years of martial arts practice, for texts such as "Mais de N anos de Artes Marciais". */
export function martialArtsYears(): number {
  return calcYears(BIRTH_YEAR, MARTIAL_ARTS_START_AGE);
}
