/** Marks a claim that still needs Nikhilesh's confirmation. Rendered as a visible "To confirm" marker. */
export const pending = (note, draft = "") => ({ pending: true, note, draft });
