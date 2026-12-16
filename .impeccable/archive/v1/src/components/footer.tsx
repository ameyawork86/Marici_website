import Link from "next/link";
import Image from "next/image";
import { Arrow, Icon } from "@helios/ui";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="Marici home">
              <Image
                src="/brand/marici-logo-white.png"
                width={146}
                height={50}
                alt="Marici"
              />
            </Link>
            <p>
              Great software.
              <br />
              Built together, wherever we are.
            </p>
            <a className="footer-email" href="mailto:info@marici.io">
              info@marici.io
              <Arrow diagonal />
            </a>
            <span className="location">
              <Icon name="globe" size={16} />
              Seattle, Washington · Working globally
            </span>
          </div>
          <div>
            <h2>Build with us</h2>
            <Link href="/remote-development">Remote development</Link>
            <Link href="/growth-engine">Growth Engine</Link>
            <Link href="/devops-assessment">DevOps assessment</Link>
            <Link href="/microsoft-practice">Microsoft practice</Link>
            <Link href="/python-development-services">Python & Django</Link>
          </div>
          <div>
            <h2>Get to know us</h2>
            <Link href="/about-marici">About Marici</Link>
            <Link href="/customer-stories">Customer stories</Link>
            <Link href="/the-helios-group">The Helios Group</Link>
            <Link href="/connect-with-us">Connect with us</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Marici. All rights reserved.</span>
          <div>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/cookie-policy">Cookies</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <span>
            Part of the{" "}
            <Link href="/the-helios-group">
              Helios ecosystem
              <Arrow diagonal />
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
