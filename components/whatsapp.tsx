"use client";

import { useEffect } from "react";
import { whatsappHref } from "@/lib/site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.38-1.4a10 10 0 0 0 4.66 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2Zm5.75 13.98c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.18-4.93-4.37-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.37-.42.5-.14.14-.29.29-.12.56.16.28.73 1.2 1.56 1.95 1.08.96 1.98 1.26 2.26 1.4.28.14.44.12.6-.07.17-.19.7-.81.89-1.09.19-.28.37-.23.64-.14.26.1 1.67.79 1.96.93.28.14.47.21.54.33.07.12.07.68-.17 1.36Z"
      />
    </svg>
  );
}

export function WhatsAppLink({
  children,
  className,
  placement,
  text,
}: {
  children: React.ReactNode;
  className?: string;
  placement: string;
  text?: string;
}) {
  return (
    <a
      className={className}
      href={whatsappHref(text)}
      target="_blank"
      rel="noopener noreferrer"
      data-whatsapp={placement}
    >
      {children}
    </a>
  );
}

export function WhatsAppTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("[data-whatsapp]");
      if (!link) return;
      window.gtag?.("event", "whatsapp_click", {
        placement: link.getAttribute("data-whatsapp") || "unknown",
        link_url: link.getAttribute("href") || "",
        transport_type: "beacon",
      });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

export function WhatsAppFloat() {
  return (
    <>
      <WhatsAppTracker />
      <a
        className="whatsapp-float"
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        data-whatsapp="floating"
        aria-label="Chat with Shunwo on WhatsApp"
      >
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
