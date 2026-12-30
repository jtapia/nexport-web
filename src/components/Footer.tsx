"use client";

import { asset } from "@/lib/asset";
import { HOME, PRIVACY_URL, SUPPORT_EMAIL, SUPPORT_URL, TERMS_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-border pt-16 pb-8" style={{ backgroundColor: "var(--color-footer-bg)" }}>
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/app-icon.webp")} alt="" width={24} height={24} className="rounded-[6px]" />
              <span className="text-lg font-bold">NexPort</span>
            </div>
            <p className="text-sm text-dim mt-2 max-w-xs">
              An iOS file-transfer client that puts your NAS and servers in the Files app.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6 sm:gap-16">
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold mb-1">Product</h3>
              <a href={`${HOME}#how-it-works`} className="text-sm text-dim hover:text-foreground transition-colors">How It Works</a>
              <a href={`${HOME}#features`} className="text-sm text-dim hover:text-foreground transition-colors">Features</a>
              <a href={`${HOME}#pricing`} className="text-sm text-dim hover:text-foreground transition-colors">Pricing</a>
              <a href={`${HOME}#download`} className="text-sm text-dim hover:text-foreground transition-colors">Download</a>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold mb-1">Legal</h3>
              <a href={PRIVACY_URL} className="text-sm text-dim hover:text-foreground transition-colors">Privacy Policy</a>
              <a href={TERMS_URL} className="text-sm text-dim hover:text-foreground transition-colors">Terms of Use</a>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold mb-1">Support</h3>
              <a href={SUPPORT_URL} className="text-sm text-dim hover:text-foreground transition-colors">Help Center</a>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-sm text-dim hover:text-foreground transition-colors">Contact</a>
              <a href={`${HOME}#faq`} className="text-sm text-dim hover:text-foreground transition-colors">FAQ</a>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-5 border-t border-border">
          <p className="text-xs text-dim text-center">&copy; 2026 NexPort. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
