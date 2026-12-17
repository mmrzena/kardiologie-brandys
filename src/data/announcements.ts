export type Announcement = {
  title: string
  message: string
  startDate: string
  endDate: string
  link?: string
  linkLabel?: string
  /** Also show as a site-wide modal until the visitor dismisses it. */
  popup?: boolean
}

export const DEFAULT_LINK_LABEL = 'Více informací'

// Prague calendar days, so the server (UTC) and visitors in any time zone agree on the dates.
// en-CA formats as YYYY-MM-DD, which compares correctly as a string.
const pragueDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Prague',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** Start and end dates are inclusive. */
export const isAnnouncementActive = (announcement: Announcement, now: Date) => {
  const today = pragueDate.format(now)
  return announcement.startDate <= today && today <= announcement.endDate
}

export const announcements: Announcement[] = [
  {
    title: 'Od 23. 12. 2026 do 3. 1. 2027 neordinujeme',
    message:
      'Přejeme Vám příjemné prožití vánočních svátků a šťastný rok 2027.\n\nKardiologie Brandýs',
    startDate: '2026-12-17',
    endDate: '2027-01-03',
    popup: true,
  },
  {
    title: 'V pondělí 11.5. a úterý 12.5. neordinujeme',
    message:
      'Ve dnech pondělí 11.5. a úterý 12.5. neordinujeme z důvodu účasti na Výročním sjezdu České kardiologické společnosti v Brně. Děkujeme za pochopení. Pro všechny požadavky využijte náš kontaktní formulář.',
    startDate: '2026-05-07',
    endDate: '2026-05-12',
  },
  {
    title: 'Změna ordinační doby ve středu 1. 4. 2026',
    message:
      'Z důvodu přerušení dodávky elektrické energie ordinujeme výjimečně v čase 14:00 - 18:00.',
    startDate: '2026-03-24',
    endDate: '2026-04-01',
  },
  {
    title: 'Ambulance uzavřena',
    message:
      'Ve středu 10. dubna bude ordinace z technických důvodů uzavřena. V urgentních případech využijte prosím cardiocentrum FN Motol.',
    startDate: '2024-04-08',
    endDate: '2025-04-11',
    link: '/kontakt',
    linkLabel: 'Zobrazit kontakty',
  },
  {
    title: 'Zástup mimo ordinační dobu',
    message:
      'Ve dnech 15.–17. dubna zajišťujeme pouze telefonické konzultace. Sestry vás nasměrují na nejbližší dostupný termín.',
    startDate: '2024-04-14',
    endDate: '2024-04-18',
  },
]
