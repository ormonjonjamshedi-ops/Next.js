'use client'

import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

const languages: Record<string, { label: string; flag: string }> = {
  tj: { label: 'TJ', flag: '/images/flags/tj.svg' },
  en: { label: 'EN', flag: '/images/flags/en.svg' },
  ru: { label: 'RU', flag: '/images/flags/ru.svg' },
}

export default function Header() {
  const t = useTranslations('Nav')
  const locale = useLocale()
  const pathname = usePathname()

  const links = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  
  ]

  return (
    <header className="sticky top-0 z-20 border-b border-emerald-900/60 bg-[#041611]/95 text-[#f5f5f0] shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#eddca0] to-[#b6a45d] text-sm font-extrabold text-[#041611] shadow-sm">
            O
          </span>
          <span className="text-lg font-semibold tracking-wide text-[#f5f5f0]">
            {t('brand')}
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
          {links.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-white/10 text-[#eddca0] ring-1 ring-[#b6a45d]/40'
                    : 'text-[#d6d6ce] hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
          {routing.locales.map((loc) => {
            const item = languages[loc]
            return (
              <Link
                key={loc}
                href={pathname}
                locale={loc}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  loc === locale
                    ? 'bg-gradient-to-r from-[#d6be6b] to-[#b6a45d] text-[#041611] shadow-xs'
                    : 'text-[#d6d6ce] hover:bg-white/10 hover:text-white'
                }`}
              >
                <Image
                  src={item.flag}
                  alt={item.label}
                  width={18}
                  height={12}
                  unoptimized
                  className="rounded-[2px] object-cover"
                />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </header>
  )
}
