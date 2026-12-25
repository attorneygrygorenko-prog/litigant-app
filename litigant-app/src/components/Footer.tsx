import { useLocale, useTranslations } from 'next-intl';
import LogoMark from './LogoMark';
import { Link } from '@/i18n/routing';
import TrackedLink from './TrackedLink';
import {
  FacebookIcon,
  InstagramIcon,
  ThreadsIcon,
  LinkedInIcon
} from './SocialIcons';
import { ERAU_PROFILE_URL, SOCIAL_LINKS } from '@/data/social';
import type { Locale } from '@/i18n/routing';
import { SLUG_BY_LOCALE } from '@/data/practices';

export default function Footer() {
  const tFooter = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tHome = useTranslations('home');
  const locale = useLocale() as Locale;

  return (
    <footer>
      <div className="wrap">
        <div className="foot-g">
          <div className="foot-brand">
            <Link href="/" className="logo">
              <div className="logo-sq">
                <LogoMark tone="dark" size={46} />
              </div>
              <div className="logo-text">
                <span className="logo-name">LITIGANT</span>
                <span className="logo-sub">{tNav('lawOffice')}</span>
              </div>
            </Link>
            <p className="foot-desc">{tFooter('desc')}</p>
            <p className="foot-etym">{tFooter('etymology')}</p>
            <p className="foot-reg">
              <a href={ERAU_PROFILE_URL} target="_blank" rel="noopener" title={tFooter('erauTitle')}>
                {tFooter('reg')}
              </a>
            </p>
            <div className="foot-social">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={SOCIAL_LINKS.threads}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="Threads"
              >
                <ThreadsIcon />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          <div className="foot-col">
            <h3>{tFooter('practicesTitle')}</h3>
            <ul>
              <li><Link href="/ekspertyza">{tHome('prac1Title')}</Link></li>
              <li><Link href="/ekspertyza">{tFooter('stateDisputes')}</Link></li>
              <li><Link href={`/ekspertyza/${SLUG_BY_LOCALE.bankruptcy[locale]}`}>{tFooter('arbitration')}</Link></li>
              <li><Link href="/ekspertyza">GR · Lobbying</Link></li>
              <li><Link href="/ekspertyza#international">{tFooter('maritime')}</Link></li>
              <li><Link href="/ekspertyza#international">{tFooter('intlArbitration')}</Link></li>
            </ul>
          </div>

          <div className="foot-col">
            <h3>{tFooter('bureauTitle')}</h3>
            <ul>
              <li><Link href="/pro-nas">{tFooter('founder')}</Link></li>
              <li><Link href="/analityka">{tNav('blog')}</Link></li>
              <li><Link href="/checklist">{tFooter('checklist')}</Link></li>
              <li><Link href="/kontakty">{tNav('submitCase')}</Link></li>
            </ul>
          </div>

          <div className="foot-col">
            <h3>{tFooter('linksTitle')}</h3>
            <ul className="foot-links">
              <li>
                <a href="https://eku-expert.od.ua/" target="_blank" rel="noopener">
                  {tFooter('linkEkuName')}
                  <span>{tFooter('linkEkuSub')}</span>
                </a>
              </li>
              <li>
                <a href="https://grygorenko.pro/" target="_blank" rel="noopener">
                  {tFooter('linkGrygName')}
                  <span>{tFooter('linkGrygSub')}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="foot-col">
            <h3>{tFooter('contactsTitle')}</h3>
            <ul>
              <li><TrackedLink href="tel:+380445010207" event="phone_click" params={{ location: 'kyiv' }}>+38 (044) 501-02-07</TrackedLink></li>
              <li>
                <a href="mailto:kyiv@litigant.legal">kyiv@litigant.legal</a>
                <span aria-hidden="true" style={{ color: 'rgba(255,255,255,.25)', margin: '0 8px' }}>·</span>
                <a href="mailto:odesa@litigant.legal">odesa@litigant.legal</a>
              </li>
              <li style={{ color: 'rgba(255,255,255,.2)', fontSize: '11px', marginTop: '4px' }}>
                {tFooter('cities')}
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-bot">
          <div>{tFooter('copyright')}</div>
          <div><Link href="/privacy">{tFooter('privacy')}</Link></div>
        </div>
      </div>
    </footer>
  );
}
