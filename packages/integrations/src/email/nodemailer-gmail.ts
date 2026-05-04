import nodemailer, { type Transporter } from 'nodemailer';

/**
 * Gmail SMTP transporter using an App Password (free, 500 sends/day).
 * Requires:
 *   GMAIL_USER=youraddress@gmail.com
 *   GMAIL_APP_PASSWORD=16-char app password (not the account password)
 *
 * App Password setup:
 *   1. Enable 2-Step Verification on the Google Account
 *   2. https://myaccount.google.com/apppasswords → "Mail" / "Other" → copy 16-char string
 *   3. Drop into env, never commit
 */
export interface GmailTransportOptions {
  user?: string;
  appPassword?: string;
}

export function createGmailTransport({
  user = process.env.GMAIL_USER,
  appPassword = process.env.GMAIL_APP_PASSWORD,
}: GmailTransportOptions = {}): Transporter {
  if (!user || !appPassword) {
    throw new Error('[createGmailTransport] GMAIL_USER and GMAIL_APP_PASSWORD must be set');
  }
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass: appPassword },
  });
}

export interface SendLeadEmailOptions {
  /** Override the from address. Defaults to `EMAIL_FROM` then `GMAIL_USER`. */
  from?: string;
  /** Override the to address. Defaults to `EMAIL_TO` then `GMAIL_USER`. */
  to?: string;
  subject: string;
  /** Plain-text body. */
  text?: string;
  /** HTML body. */
  html?: string;
  /** Reply-To header — set to the lead's email so the reply goes to them. */
  replyTo?: string;
  transport?: Transporter;
}

/**
 * Strip CR/LF/NUL from a single email header value. Header injection
 * (e.g. a `name` containing `\nBcc: victim@x.com`) is the classic SMTP
 * abuse vector — Nodemailer doesn't validate by default.
 */
function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n ]+/g, ' ').slice(0, 256);
}

/** Reject obviously malformed addresses before passing to SMTP. */
function isValidEmail(addr: string): boolean {
  // Conservative: ASCII local + domain, no whitespace, max 254 chars.
  if (addr.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr);
}

export async function sendLeadEmail({
  from = process.env.EMAIL_FROM ?? process.env.GMAIL_USER,
  to = process.env.EMAIL_TO ?? process.env.GMAIL_USER,
  subject,
  text,
  html,
  replyTo,
  transport,
}: SendLeadEmailOptions) {
  if (!from || !to) {
    throw new Error('[sendLeadEmail] from/to addresses are required');
  }
  if (!isValidEmail(from) || !isValidEmail(to)) {
    throw new Error('[sendLeadEmail] from/to must be valid email addresses');
  }
  const safeReplyTo = replyTo && isValidEmail(replyTo) ? replyTo : undefined;
  const tx = transport ?? createGmailTransport();
  return tx.sendMail({
    from,
    to,
    subject: sanitizeHeader(subject),
    ...(text ? { text } : {}),
    ...(html ? { html } : {}),
    ...(safeReplyTo ? { replyTo: safeReplyTo } : {}),
  });
}
