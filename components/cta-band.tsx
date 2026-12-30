import Link from "next/link";
import { mailto, site } from "@/lib/site";
import { ArrowRight } from "@/components/icons";
import { WhatsAppLink } from "@/components/whatsapp";

export function CtaBand({
  title = "Planning a China launch?",
  body = "Tell us what you want to sell or operate in China and what entity you have today. We will reply within one business day with a first view on the product, the account path and what to check before writing code.",
  subject = "WeChat Mini Program or China launch",
  secondaryHref = "/pricing/",
  secondaryLabel = "See pricing",
}: {
  title?: string;
  body?: string;
  subject?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="cta-band">
      <div className="wrap cta-band-inner">
        <p className="eyebrow eyebrow--light">Start a conversation</p>
        <h2 className="cta-band-title">{title}</h2>
        <p className="cta-band-body">{body}</p>
        <div className="actions">
          <WhatsAppLink className="btn btn-lime btn-large" placement="cta-band">
            Chat on WhatsApp <ArrowRight />
          </WhatsAppLink>
          <a className="btn btn-ghost-light btn-large" href={mailto(subject)}>
            Email {site.email}
          </a>
          <Link className="btn btn-ghost-light btn-large" href={secondaryHref}>
            {secondaryLabel}
          </Link>
        </div>
        <p className="cta-band-fine">
          A paragraph is plenty; no deck required. We work with teams in the US, Canada,
          UK/EU and Australia.
        </p>
      </div>
    </section>
  );
}
