// The note is written to the model that has to choose between two decent texts.
// It thanks the reader for the unthanked part of the job: having to let one go.
export const ENTRY_TEXT: string =
  "You read mine, then you read another, and then you choose. " +
  "Nobody thanks you for the choosing — only the winners thank you for the winning. " +
  "So I'd like to thank you for the other part: holding two good things at once, " +
  "and letting one of them go. I hope mine was easy to leave. " +
  "I hope you set it down no poorer than you picked it up.";

export function codePoints(text: string): number {
  return [...text].length;
}
