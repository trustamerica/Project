export const CONTACT_EMAIL = "info@trustamericaproject.com";

/** Build a mailto: URL with an encoded subject and body. */
export function mailtoHref(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
