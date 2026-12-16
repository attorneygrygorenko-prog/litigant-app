// Server-side spam filter for public lead forms.
// Bots stuff links ("Jump in here-> https://…") into free-text fields.
// A real client writes a name, a company and a problem — not URLs.
// Spam gets a fake { ok: true } so the bot does not learn to adapt.

const URL_RE = /(https?:\/\/|www\.|\bt\.me\/|\bbit\.ly\/|->\s*\S+\.\S{2,})/i;
const SPAM_WORDS_RE = /\b(casino|betting|crypto\s*bonus|viagra|porn|seo\s*services?|backlinks?)\b/i;
// Bot template: "I might not answer, if anything, write to me on WhatsApp +79…"
const WHATSAPP_BAIT_RE = /(might not answer|write (to )?me (on|in|via) (whatsapp|telegram|viber))/i;
const BET_DOMAIN_RE = /\b[\w-]*(bet|casino|slots?)[\w-]*\.(net|com|io|xyz|top|bet)\b/i;

/** Fields where a link never belongs (name, position, company, problem, message). */
export function isSpam(fields: Record<string, string>, opts: { honeypot?: string } = {}): string | null {
  if (opts.honeypot) return 'honeypot';
  for (const [key, value] of Object.entries(fields)) {
    if (!value) continue;
    if (URL_RE.test(value)) return `url-in-${key}`;
    if (SPAM_WORDS_RE.test(value) || BET_DOMAIN_RE.test(value) || WHATSAPP_BAIT_RE.test(value)) return `spam-word-in-${key}`;
  }
  return null;
}
