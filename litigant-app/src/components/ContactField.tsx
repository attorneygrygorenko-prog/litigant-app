'use client';

import { useEffect, useId, useState } from 'react';
import { useTranslations } from 'next-intl';
import { hasReplyContact, looksForeignPhone } from '@/lib/contact';

type Props = {
  placeholder: string;
  className?: string;
  type?: 'text' | 'tel';
  autoComplete?: string;
  /** Visible label; without it the placeholder names the field. */
  label?: string;
  /** The form was submitted without a usable contact. */
  invalid?: boolean;
};

/** Phone or email; a non-Ukrainian phone also asks for an email. */
export default function ContactField({
  placeholder,
  className = 'field',
  type = 'text',
  autoComplete,
  label,
  invalid = false
}: Props) {
  const t = useTranslations('contactField');
  const id = useId();
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [asked, setAsked] = useState(false);

  const needsEmail = contact.trim() !== '' && !hasReplyContact(contact);
  useEffect(() => {
    if (invalid && needsEmail) setAsked(true);
  }, [invalid, needsEmail]);
  // A field that already has text never disappears while the visitor types.
  const showEmail = (needsEmail && (asked || looksForeignPhone(contact))) || email !== '';

  return (
    <>
      {label && <label className="f-lbl" htmlFor={`${id}-contact`}>{label}</label>}
      <input
        id={`${id}-contact`}
        className={className}
        name="contact"
        type={type}
        required
        placeholder={placeholder}
        aria-label={label ? undefined : placeholder}
        autoComplete={autoComplete}
        value={contact}
        onChange={(e) => setContact(e.target.value)}
      />
      {showEmail && (
        <div className="cf-email">
          <input
            className={className}
            name="email"
            type="email"
            required={needsEmail}
            placeholder={t('emailPh')}
            aria-label={t('emailPh')}
            aria-describedby={`${id}-hint`}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p id={`${id}-hint`} className="cf-hint">{t('emailHint')}</p>
        </div>
      )}
    </>
  );
}
