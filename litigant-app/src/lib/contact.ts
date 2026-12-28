// One rule for every lead form (same as on grygorenko.pro): a Ukrainian phone
// number is enough on its own, any other contact must come with an email.
// Mass bot leads arrive with a foreign phone only.

const EMAIL_RE = /[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}/;

export function extractEmail(value: string): string {
  return value.match(EMAIL_RE)?.[0] ?? '';
}

/** +380…, 380…, 80… or 0… followed by nine digits; separators are ignored. */
export function isUkrainianPhone(value: string): boolean {
  const compact = value.replace(/[\s()\-.+]/g, '');
  return /(^|\D)(00380|380|80|0)\d{9}(?!\d)/.test(compact);
}

export function hasReplyContact(value: string): boolean {
  return Boolean(extractEmail(value)) || isUkrainianPhone(value);
}

/** The visitor is typing a non-Ukrainian phone: show the email field early. */
export function looksForeignPhone(value: string): boolean {
  if (value.includes('@') || /\p{L}/u.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 4 && !/^(00380|380|80|0(?!0))/.test(digits);
}

/** Reads `contact` + `email` from a form; null when an email is still needed. */
export function readContact(fd: FormData): string | null {
  const contact = String(fd.get('contact') || '').trim();
  const email = String(fd.get('email') || '').trim();
  const full = email && !contact.includes(email) ? `${contact}, ${email}` : contact;
  return contact && hasReplyContact(full) ? full : null;
}

/** Splits "phone, email" (either part may be missing). */
export function splitContact(value: string): { phone: string; email: string } {
  const email = extractEmail(value);
  const phone = email ? value.replace(email, '').replace(/^[\s,;]+|[\s,;]+$/g, '') : value;
  return { phone, email };
}
