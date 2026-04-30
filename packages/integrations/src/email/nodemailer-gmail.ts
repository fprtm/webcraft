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
    throw new Error(
      '[createGmailTransport] GMAIL_USER and GMAIL_APP_PASSWORD must be set',
    );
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
  const tx = transport ?? createGmailTransport();
  return tx.sendMail({ from, to, subject, text, html, replyTo });
}
