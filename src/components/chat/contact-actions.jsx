import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, MessageCircle } from "lucide-react";

import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const DEFAULT_SUBJECT = "Hello from your portfolio";
const DEFAULT_BODY = "Hi Apramit,\n\nI found your portfolio and would like to talk.";
const q = encodeURIComponent;

export const whatsappHref = (text = DEFAULT_BODY) => `https://wa.me/${profile.whatsapp}?text=${q(text)}`;

// A bare mailto: link does nothing for visitors with no default mail app
// (common on Macs and for anyone on Gmail/Outlook in the browser), so email
// opens a small menu: web compose for Gmail and Outlook, or the mail app.
export function EmailMenu({
  subject = DEFAULT_SUBJECT,
  body = DEFAULT_BODY,
  className,
  children,
  ariaLabel,
  placement = "auto",
}) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(placement === "up");
  const ref = useRef(null);

  const toggle = () => {
    // auto: open upward when the menu (~170px) would run under the composer
    if (!open && placement === "auto") {
      setUp(window.innerHeight - ref.current.getBoundingClientRect().bottom < 280);
    }
    setOpen((v) => !v);
  };

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const to = profile.email;
  const options = [
    { label: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${q(subject)}&body=${q(body)}` },
    { label: "Outlook", href: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${q(subject)}&body=${q(body)}` },
    { label: "Mail app", href: `mailto:${to}?subject=${q(subject)}&body=${q(body)}` },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={toggle}
        className={className}
      >
        {children ?? (
          <>
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
          </>
        )}
      </button>
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute left-0 z-30 min-w-[220px] rounded-xl border border-line-strong bg-elevated p-1 shadow-card",
            up ? "bottom-full mb-2" : "top-full mt-2"
          )}
        >
          {options.map((o) => (
            <a
              key={o.label}
              role="menuitem"
              href={o.href}
              target={o.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex min-h-[40px] items-center rounded-lg px-3 text-sm font-medium text-ink-1 transition-colors hover:bg-surface-hover focus-visible:bg-surface-hover focus-visible:outline-none"
            >
              {o.label}
            </a>
          ))}
          <p className="select-all px-3 pb-2 pt-1 font-mono text-[11px] text-ink-3">{to}</p>
        </div>
      )}
    </div>
  );
}

export function WhatsAppLink({ text, className, children, ariaLabel }) {
  return (
    <a
      href={whatsappHref(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
    >
      {children ?? (
        <>
          <MessageCircle className="h-4 w-4 text-[#1fa855]" aria-hidden="true" />
          WhatsApp
        </>
      )}
    </a>
  );
}
