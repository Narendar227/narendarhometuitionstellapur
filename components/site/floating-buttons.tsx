import { WHATSAPP_URL } from './site-data'
import { WhatsappIcon } from './whatsapp-icon'

export function FloatingButtons() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Narendar Home Tuitions on WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] ring-4 ring-background/70 transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-[#25D366]/40 sm:bottom-6 sm:right-6 sm:size-16"
    >
      <WhatsappIcon className="size-8 sm:size-9" />
    </a>
  )
}
