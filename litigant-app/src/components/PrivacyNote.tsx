'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

/** One-line notice under every form that sends personal data. */
export default function PrivacyNote() {
  const t = useTranslations('popups');
  return (
    <p className="privacy-note">
      {t.rich('formPrivacy', { link: (c) => <Link href="/privacy">{c}</Link> })}
    </p>
  );
}
