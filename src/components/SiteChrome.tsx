import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ChevronDown, Crown, House, Search } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="USToolkit home">
          <Image
            src="/ustoolkit-logo.png"
            alt="USToolkit - All-in-One Online Tools"
            width={1524}
            height={493}
            className="brand-logo"
            priority
          />
          <span className="pro-mark">PRO</span>
        </Link>
        <nav className="nav-links">
          <Link className="nav-home" href="/">
            <House size={15} fill="currentColor" /> Home
          </Link>
          <a href="/#all-tools">Tools <ChevronDown size={14} /></a>
          <a href="/#categories">Categories <ChevronDown size={14} /></a>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="nav-actions">
          <a className="nav-search" href="/#all-tools" aria-label="Search tools">
            <Search size={22} />
          </a>
          <Link className="upgrade-btn" href="/pricing">
            <Crown size={16} fill="currentColor" /> Upgrade to Pro
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <Link href="/" className="brand" aria-label="USToolkit home">
            <Image
              src="/ustoolkit-logo.png"
              alt="USToolkit - All-in-One Online Tools"
              width={1524}
              height={493}
              className="brand-logo"
            />
          </Link>
        </div>
        <nav className="footer-links">
          <Link href="/">Home</Link>
          <a href="/#all-tools">Tools</a>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/terms">Disclaimer</Link>
        </nav>
        <a href="#top" className="back-top" aria-label="Back to top">
          <ArrowUp size={19} />
        </a>
      </div>
      <div className="container copyright">
        © {new Date().getFullYear()} USToolkit. All rights reserved.
      </div>
    </footer>
  );
}
