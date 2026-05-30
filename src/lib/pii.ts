/**
 * Masks an email address for display, keeping the first and last characters
 * of the local-part visible.  Examples:
 *   `johndoe@example.com` → `j*****e@example.com`
 *   `ab@example.com`      → `a***@example.com`
 * Non-email strings are returned unchanged.
 */
export function maskEmail(email: string): string {
  if (!email || !email.includes("@")) return email;
  const [local, domain] = email.split("@");
  if (local.length <= 2) return `${local[0]}***@${domain}`;
  return `${local[0]}${"*".repeat(local.length - 2)}${local[local.length - 1]}@${domain}`;
}

/**
 * Masks a person's name for display, keeping the first and last character of
 * each space-separated word.  Short words (≤2 characters) are shown in full.
 * Example:
 *   `John Doe` → `J***n D**e`
 */
export function maskName(name: string): string {
  if (!name || name.length <= 1) return name;
  const parts = name.split(" ");
  return parts
    .map((p) => {
      if (p.length <= 2) return p;
      return `${p[0]}${"*".repeat(p.length - 2)}${p[p.length - 1]}`;
    })
    .join(" ");
}
