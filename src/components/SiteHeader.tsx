"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <div className="disclosure">
        <div className="wrap">
          <span>Independent matching service. We are not a foundation repair contractor.</span>
          <span>Free quotes from local pros</span>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-row">
          <Link className="brand" href="/">Fix Texas <span>Foundations</span></Link>
          <button
            className="menu-toggle secondary"
            type="button"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
          <nav id="primary-nav" className={open ? "nav open" : "nav"} aria-label="Primary">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>
            ))}
            <Link className="button" href="/#quote" onClick={() => setOpen(false)}>Get quotes</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
