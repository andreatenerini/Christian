import Link from 'next/link'
import Image from 'next/image'
import type { Impostazioni } from '@/payload-types'
import type { Contatti } from '@/lib/contatti'
import type { ReactNode } from 'react'
import { FacebookIcon, PhoneIcon, WhatsAppIcon } from './Icons'
import { SunStripes } from './SunStripes'
import { Collaborazioni } from './Collaborazioni'

interface SocialLink {
  label: string
  href: string
  icon?: ReactNode
  /** classi colore/hover; senza, il link usa lo stile neutro del footer */
  tone?: string
}

interface FooterProps {
  nav: { href: string; label: string }[]
  legali: { href: string; label: string }[]
  impostazioni: Impostazioni
  contatti: Contatti
}

export function Footer({ nav, legali, impostazioni, contatti }: FooterProps) {
  const social: SocialLink[] = [
    { label: 'Instagram', href: impostazioni.instagram ?? '' },
    {
      label: 'Facebook',
      href: impostazioni.facebook ?? '',
      icon: <FacebookIcon className="h-5 w-5" />,
      // blu Facebook schiarito per il contrasto sul fondo scuro, come il verde di WhatsApp
      tone: 'text-[#6AA6F8] hover:text-[#A3C8FB]',
    },
    { label: 'TikTok', href: impostazioni.tiktok ?? '' },
  ].filter((s) => s.href)

  return (
    <footer className="relative mt-auto bg-petrol-ink pb-24 text-cream/80 md:pb-0">
      <SunStripes className="opacity-90" direction="up" />
      <div className="container-app grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          {/* sotto i 360px logo e scritta più piccoli, altrimenti escono dallo schermo */}
          <div className="flex items-center gap-3 min-[360px]:gap-4">
            <Image
              src="/logo-american-dream-512.png"
              alt=""
              width={80}
              height={80}
              className="h-16 w-16 shrink-0 min-[360px]:h-20 min-[360px]:w-20"
            />
            <div>
              <p className="text-lg font-light uppercase tracking-[0.18em] text-cream min-[360px]:text-xl">Americanitalia</p>
              <p className="mt-1 whitespace-nowrap text-xs uppercase tracking-[0.18em] text-sage min-[360px]:tracking-[0.3em]">LLC · Maitland, Florida</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-cream/65">
            Vacanze studio in Florida per ragazzi e adulti, seguite di persona dalla partenza in Italia fino al ritorno.
          </p>
          <a
            href={contatti.telLink}
            className="mt-7 inline-flex items-center gap-3 font-display text-3xl text-cream transition hover:text-sun-gold"
          >
            <PhoneIcon className="h-6 w-6 text-sun-orange" />
            {contatti.telefono}
          </a>
          <p className="mt-2 text-sm font-semibold text-sun-gold">{contatti.claim}</p>
        </div>

        <div>
          <p className="eyebrow text-sage">Il sito</p>
          <ul className="mt-5 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-sun-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {contatti.waLink && (
            <a
              href={contatti.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[#5BE38E] transition hover:text-[#8af0b0]"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
          )}
          {social.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 transition ${s.tone ?? 'hover:text-sun-gold'}`}
                  >
                    {s.icon} {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className="eyebrow text-sage">Ragione sociale</p>
          <address className="mt-5 space-y-1.5 text-[15px] not-italic leading-relaxed">
            <span className="block font-semibold text-cream">{impostazioni.ragioneSociale}</span>
            {impostazioni.ein && <span className="block">{impostazioni.ein}</span>}
            {impostazioni.indirizzo && <span className="block whitespace-pre-line">{impostazioni.indirizzo}</span>}
            {contatti.email && (
              <span className="block pt-2">
                Email:{' '}
                <a href={`mailto:${contatti.email}`} className="break-all hover:text-sun-gold">
                  {contatti.email}
                </a>
              </span>
            )}
          </address>
        </div>
      </div>
      <Collaborazioni />
      <div className="border-t border-cream/10">
        <div className="container-app flex flex-col gap-3 py-6 text-[13px] text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {impostazioni.ragioneSociale}. Tutti i diritti riservati.
          </p>
          <ul className="flex flex-wrap gap-5">
            {legali.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-cream">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
