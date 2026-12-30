"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const faqs = [
  {
    q: "What protocols does NexPort support?",
    a: "SFTP, FTP, explicit FTPS, SMB, WebDAV, NFS, SSH (terminal), and S3-compatible storage. WebDAV and SFTP can also appear in the iOS Files app; the others are browsed in-app.",
  },
  {
    q: "How does the Files app integration work?",
    a: "Turn on Show in Files on a WebDAV or SFTP connection and NexPort registers it as a File Provider. It then shows up under Files → Browse → NexPort, where you can open, create, rename, and delete. Files up to 100 MB finish in Files; larger downloads hand off to NexPort. SFTP needs its host key trusted in NexPort first, and Files asks you to unlock the connection in NexPort before using it.",
  },
  {
    q: "What's free, and what does Pro unlock?",
    a: "Every feature works on the free tier — all protocols, Files integration, the SSH terminal, Photo Backup, and transfers. Free is limited to 3 saved connections. NexPort Pro is a one-time $29.99 purchase that removes the limit for unlimited connections. There is no subscription.",
  },
  {
    q: "Is Pro a subscription?",
    a: "No. NexPort Pro is a single non-consumable in-app purchase. Buy it once and it stays unlocked. You can re-enable it on a new device with Restore Purchase in Settings using the same Apple ID.",
  },
  {
    q: "Do I need an account?",
    a: "No. NexPort has no account system and no sign-in. You add your own servers; credentials are stored in the iOS Keychain and never leave your device except to reach the servers you configure.",
  },
  {
    q: "How does NexPort handle security?",
    a: "SFTP and SSH verify host keys on first connect and block a changed key until you confirm it. FTPS uses strict TLS validation with no silent downgrade to plain FTP. Cleartext protocols (FTP, SMB, NFS, plain HTTP WebDAV) are clearly marked as unencrypted and ask before connecting.",
  },
  {
    q: "Can I back up my photos to my NAS?",
    a: "Yes. Settings → Photo Backup lets you pick a saved connection and upload camera-roll photos (optionally videos) into month folders on the server while NexPort is open. Progress shows in the Transfers tab. iOS limits background work, so keep NexPort open while the queue finishes.",
  },
  {
    q: "Does the SSH terminal work?",
    a: "Yes — an interactive shell with Esc, Tab, Ctrl, arrows, ANSI colors, copy/paste, and reconnect. SSH keys use the same saved profiles as SFTP. Passphrase-protected SSH keys stay in-app (not available to the Files integration).",
  },
  {
    q: "Which NAS devices are supported?",
    a: "Set Up a NAS… includes guided steps for Synology, QNAP, TrueNAS, Nextcloud, and Mac Remote Login / File Sharing. Anything that speaks a supported protocol works — and Find Devices scans your Wi‑Fi for SFTP, FTP, SMB, WebDAV, and NFS servers.",
  },
  {
    q: "Does NexPort upload my files anywhere?",
    a: "No. There are no NexPort servers. Files move directly between your device and the servers you set up. There is no analytics or telemetry.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section ref={ref} id="faq" className="py-16 md:py-32">
      <div className="max-w-[720px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">FAQ</p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">Questions, answered.</h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: 0.05 * index }}
                className="rounded-2xl border border-border bg-card overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-sm sm:text-base">{item.q}</span>
                  <span className="text-dim text-xl leading-none shrink-0">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-muted leading-relaxed border-t border-border pt-3">
                    {item.a}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
