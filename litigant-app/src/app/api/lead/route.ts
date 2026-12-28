import { NextResponse } from 'next/server';
import { appendLead, type LeadRow } from '@/lib/sheets';
import { sendLeadEmail } from '@/lib/email';

import { notifyCrm } from '@/lib/crm';
import { isSpam } from '@/lib/spam';
import { hasReplyContact } from '@/lib/contact';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const REQUIRED: (keyof LeadRow)[] = ['name', 'position', 'company', 'challenge', 'contact'];

function clean(v: unknown, max = 2000) {
  if (typeof v !== 'string') return '';
  return v.trim().slice(0, max);
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid-json' }, { status: 400 });
  }

  const row: LeadRow = {
    name: clean(body.name, 200),
    position: clean(body.position, 200),
    company: clean(body.company, 200),
    industry: clean(body.industry, 200),
    challenge: clean(body.challenge, 4000),
    asset_value: clean(body.asset_value, 200),
    contact: clean(body.contact, 200),
    locale: clean(body.locale, 8),
    page: clean(body.page, 500)
  };

  for (const k of REQUIRED) {
    if (!row[k]) {
      return NextResponse.json({ ok: false, error: `missing-${k}` }, { status: 400 });
    }
  }

  if (!hasReplyContact(row.contact)) {
    return NextResponse.json({ ok: false, error: 'missing-email' }, { status: 400 });
  }

  const spam = isSpam(
    { name: row.name, position: row.position, company: row.company, industry: row.industry, challenge: row.challenge, contact: row.contact },
    { honeypot: clean(body.website, 200) }
  );
  if (spam) {
    console.warn('lead rejected as spam', spam);
    return NextResponse.json({ ok: true });
  }

  const utm = {
    utm_source: clean(body.utm_source, 200),
    utm_medium: clean(body.utm_medium, 200),
    utm_campaign: clean(body.utm_campaign, 200),
    utm_content: clean(body.utm_content, 200),
    utm_term: clean(body.utm_term, 200)
  };

  try {
    await appendLead(row);
  } catch (err) {
    console.error('lead append failed', err);
    return NextResponse.json({ ok: false, error: 'sheets-failed' }, { status: 500 });
  }

  await notifyCrm({
    type: 'case',
    timestamp: new Date().toISOString(),
    name: row.name,
    position: row.position,
    company: row.company,
    industry: row.industry,
    challenge: row.challenge,
    asset_value: row.asset_value,
    contact: row.contact,
    locale: row.locale,
    source_page: row.page,
    ai_score: '',
    ...utm
  });

  // Email notification — fully isolated from the user response by the helper's
  // internal try/catch. A Resend outage / unverified domain / missing API key
  // will not flip the form into the err state.
  await sendLeadEmail({
    ...row,
    source: clean(body.source, 200),
    ai_review: clean(body.ai_review, 2000)
  });

  return NextResponse.json({ ok: true });
}
