const WHATSAPP_URL = 'https://wa.me/9779747808016?text=Namaste%21%20I%27m%20interested%20in%20planning%20an%20event%20at%20Royal%20Heritage.%20Could%20you%20please%20share%20availability%20and%20package%20details%3F';

export default function ContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-royal-gold/40 bg-royal-burgundyDark/95 px-4 py-3 shadow-2xl backdrop-blur-md">
      <div className="section-shell flex items-center justify-between gap-3">
        <div className="hidden items-center gap-3 text-white sm:flex">
          <span className="h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400 motion-reduce:animate-none" />
          <span className="text-sm font-medium">Questions? Talk with our event team.</span>
        </div>
        <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
          <a
            href="tel:+97714000000"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-royal-gold/40 bg-white/10 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 sm:flex-initial sm:px-5 sm:text-sm"
          >
            <i className="fa-solid fa-phone text-royal-gold" />
            <span>Call us</span>
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Royal Heritage on WhatsApp"
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-emerald-500 sm:flex-initial sm:px-6 sm:text-sm"
          >
            <i className="fa-brands fa-whatsapp text-base sm:text-lg" />
            <span className="whitespace-nowrap sm:hidden">WhatsApp</span>
            <span className="hidden whitespace-nowrap sm:inline">WhatsApp Chat</span>
          </a>
        </div>
      </div>
    </div>
  );
}