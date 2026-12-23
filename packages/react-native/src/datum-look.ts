/**
 * What a `DatumRow` says, decided apart from the drawing so it can be asserted.
 *
 * **An unanswered datum is not empty.** It reads «Sin responder» and offers «Responder»,
 * so a question nobody asked yet is found where its answer will live. An answered one
 * shows where the answer came from instead, and offers nothing: the row itself edits.
 *
 * **The words belong to the app.** Spanish is only the default; an app that speaks
 * another language passes its own, or the row answers in Spanish on its behalf.
 */

export interface DatumWords {
  /** The value of an unanswered datum: «Sin responder». */
  readonly unanswered: string;
  /** The offer, and the hint, of an unanswered datum: «Responder». */
  readonly answer: string;
  /** The hint of an answered datum: «Cambiar». */
  readonly change: string;
}

export const DATUM_WORDS: DatumWords = {
  unanswered: "Sin responder",
  answer: "Responder",
  change: "Cambiar",
};

export interface DatumLines {
  readonly value: string;
  readonly answered: boolean;
  readonly origin: string | undefined;
  readonly answer: string | undefined;
  /** What a screen reader says pressing the row does. */
  readonly hint: string;
}

export function datumLines(
  {
    value,
    origin,
  }: {
    readonly value?: string | undefined;
    readonly origin?: string | undefined;
  },
  words: DatumWords = DATUM_WORDS
): DatumLines {
  return value === undefined
    ? {
        value: words.unanswered,
        answered: false,
        origin: undefined,
        answer: words.answer,
        hint: words.answer,
      }
    : { value, answered: true, origin, answer: undefined, hint: words.change };
}
