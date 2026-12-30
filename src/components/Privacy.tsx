"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PRIVACY_URL, SUPPORT_URL } from "@/lib/site";

const promises = [
  "No account or sign-in",
  "No analytics or telemetry",
  "Credentials in the iOS Keychain",
  "Host keys verified (TOFU)",
  "Strict TLS for FTPS",
  "Cleartext protocols clearly marked",
];

export default function Privacy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="privacy" className="py-12 md:py-24 bg-gradient-to-b from-background via-surface to-background">
      <div className="max-w-[720px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="text-sync mb-5">
            <svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            Private by design — no account, no telemetry.
          </h2>
          <p className="text-base text-muted leading-relaxed mb-8">
            NexPort has no account system and no analytics. Your credentials and
            files stay on your device and travel only to the servers you
            configure — directly, over the protocols you choose.
          </p>

          <div className="rounded-2xl border border-border bg-card p-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-widest text-dim mb-3">What NexPort guarantees</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {promises.map((item) => (
                <li key={item} className="text-sm text-muted flex items-center gap-2">
                  <span className="text-sync font-bold">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted leading-relaxed border-t border-border pt-4">
              <strong className="text-foreground">You hold the keys.</strong>{" "}
              SFTP and SSH verify host keys and block a changed one until you
              confirm it. FTP, SMB, NFS, and plain HTTP WebDAV are supported for
              legacy servers, marked as unencrypted, and ask before connecting.
            </p>
            <p className="mt-4 text-sm">
              <a href={PRIVACY_URL} className="text-accent-light font-medium hover:underline underline-offset-3">
                Read the full Privacy Policy
              </a>
              {" · "}
              <a href={SUPPORT_URL} className="text-accent-light font-medium hover:underline underline-offset-3">
                Support
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
