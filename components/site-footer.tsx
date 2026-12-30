import Link from "next/link";
import { mailto, services, site } from "@/lib/site";
import { ArrowUpRight, LogoMark } from "@/components/icons";
import { WhatsAppLink } from "@/components/whatsapp";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand brand--light" href="/" aria-label="Shunwo home">
              <LogoMark className="brand-mark" />
              <span className="brand-word">Shunwo</span>
            </Link>
            <p className="footer-line">
              WeChat Mini Programs, WeChat AI agents and China-market software for
              global brands. Built by engineers you can talk to in English.
            </p>
            <p className="footer-fine">
              Working globally from UTC+8.
              <br />
              US · Canada · UK/EU · Australia
              <br />
              English · 中文
            </p>
            <p className="footer-sister">
              Sister practices:{" "}
              <a href="https://greenfde.com/">GreenFDE — AI agents &amp; FDE</a>
              {" · "}
              <a href="https://wiwana.com/">Wiwana — websites &amp; apps</a>
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-label">Capabilities</p>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}/`}>{service.short}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-label">Explore</p>
            <ul>
              <li><Link href="/services/">Services</Link></li>
              <li><Link href="/pricing/">Pricing</Link></li>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-label">Start a China launch</p>
            <ul>
              <li>
                <WhatsAppLink placement="footer">WhatsApp {site.phoneDisplay}</WhatsAppLink>
              </li>
              <li><a href={mailto("WeChat Mini Program or China launch")}>{site.email}</a></li>
              <li><a href={site.phoneHref}>{site.phoneDisplay}</a></li>
              <li><Link href="/contact/">What to tell us</Link></li>
              <li>
                <a href="https://greenfde.com/">Need AI agents or FDEs? <ArrowUpRight /></a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Shunwo. WeChat &amp; China-market software for global brands.</span>
          <span className="footer-legal">
            <button type="button" data-consent-open>Cookie settings</button>
            <Link href="/privacy/">Privacy</Link>
            <Link href="/terms/">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
