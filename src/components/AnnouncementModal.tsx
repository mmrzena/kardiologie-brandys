'use client'

import Link from 'next/link'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import ArrowUpRightIcon from '@/components/icons/ArrowUpRight'
import {
  type Announcement,
  announcements,
  DEFAULT_LINK_LABEL,
  isAnnouncementActive,
} from '@/data/announcements'

const dismissedKey = (announcement: Announcement) =>
  `announcement-dismissed:${announcement.startDate}:${announcement.title}`

const isDismissed = (announcement: Announcement) => {
  try {
    return localStorage.getItem(dismissedKey(announcement)) !== null
  } catch {
    return false
  }
}

// Dismissing in another tab closes the modal here too.
const subscribeToStorage = (onChange: () => void) => {
  window.addEventListener('storage', onChange)
  return () => window.removeEventListener('storage', onChange)
}

const findPendingAnnouncement = () => {
  const now = new Date()
  return announcements.find(
    (candidate) =>
      candidate.popup && isAnnouncementActive(candidate, now) && !isDismissed(candidate),
  )
}

// Pages are statically rendered, so the date and localStorage checks run only in the browser.
const noAnnouncementOnServer = () => undefined

export default function AnnouncementModal() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const announcement = useSyncExternalStore(
    subscribeToStorage,
    findPendingAnnouncement,
    noAnnouncementOnServer,
  )

  useEffect(() => {
    const dialog = dialogRef.current
    // StrictMode re-runs effects, and older browsers throw on showModal() of an open dialog.
    if (dialog && !dialog.open) dialog.showModal()
  }, [announcement])

  if (!announcement) return null

  // Fires for the button, the link and Escape alike.
  const handleClose = () => {
    try {
      localStorage.setItem(dismissedKey(announcement), new Date().toISOString())
    } catch {
      // Storage blocked: the modal comes back on the next visit.
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      aria-labelledby="announcement-modal-title"
      aria-describedby="announcement-modal-message"
      className="w-[calc(100%-2rem)] max-w-lg gap-4 rounded-[28px] bg-white p-6 shadow-2xl backdrop:bg-brand-navy/70 backdrop:backdrop-blur-sm open:flex sm:p-8"
    >
      <div className="w-1.5 rounded-full bg-gradient-to-b from-brand-red via-brand-red to-brand-teal" />
      <div className="min-w-0 flex-1">
        <h2
          id="announcement-modal-title"
          className="text-xl font-semibold leading-snug text-brand-navy sm:text-2xl"
        >
          {announcement.title}
        </h2>
        <p
          id="announcement-modal-message"
          className="mt-3 whitespace-pre-line leading-relaxed text-brand-slate"
        >
          {announcement.message}
        </p>
        <form method="dialog" className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-red/30 transition hover:bg-brand-red-dark"
          >
            Rozumím
          </button>
          {announcement.link ? (
            <Link
              href={announcement.link}
              onClick={() => dialogRef.current?.close()}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy transition hover:text-brand-teal"
            >
              {announcement.linkLabel ?? DEFAULT_LINK_LABEL}
              <ArrowUpRightIcon />
            </Link>
          ) : null}
        </form>
      </div>
    </dialog>
  )
}
