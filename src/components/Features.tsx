"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Feature = {
  title: string;
  desc: string;
  pro?: boolean;
  icon: React.ReactNode;
};

const features: Feature[] = [
  {
    title: "NAS in the Files app",
    desc: "Show in Files registers a WebDAV or SFTP connection as a File Provider — browse, open, create, rename, and delete under Files → Browse → NexPort.",
    icon: (
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Every protocol",
    desc: "SFTP, FTP, FTPS, SMB, WebDAV, NFS, SSH, and S3-compatible storage — saved as profiles in one connection manager.",
    icon: (
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="6" rx="1.5" /><rect x="2" y="14" width="20" height="6" rx="1.5" /><line x1="6" y1="7" x2="6.01" y2="7" /><line x1="6" y1="17" x2="6.01" y2="17" />
      </svg>
    ),
  },
  {
    title: "Guided NAS setup",
    desc: "Set Up a NAS… walks through Synology, QNAP, TrueNAS, Nextcloud, and Mac Remote Login / File Sharing — and Find Devices browses Wi‑Fi for you.",
    icon: (
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0114 0" /><path d="M1.42 9a16 16 0 0121.16 0" /><path d="M8.53 16.11a6 6 0 016.95 0" /><line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    ),
  },
  {
    title: "Host-key verification",
    desc: "SFTP and SSH verify host keys on first connect (TOFU). A changed key is blocked until you confirm it — no silent trust.",
    icon: (
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
  },
  {
    title: "Credentials in the Keychain",
    desc: "Passwords and private keys are stored in the iOS Keychain. FTPS uses strict TLS; cleartext protocols are marked and ask before connecting.",
    icon: (
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="15" r="4" /><path d="M10.85 12.15L19 4" /><path d="M18 5l2 2" /><path d="M15 8l2 2" />
      </svg>
    ),
  },
  {
    title: "Transfers you can trust",
    desc: "Multi-select uploads and downloads with progress, cancel, retry, and conflict handling — replace, keep both, or cancel.",
    icon: (
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /><polyline points="7.5 4.21 12 6.81 16.5 4.21" />
      </svg>
    ),
  },
  {
    title: "Photo Backup",
    desc: "Send your camera roll (and optionally videos) to a saved server into month folders while NexPort is open, tracked in the Transfers tab.",
    icon: (
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7l1.5-2h5L16 7" /><circle cx="12" cy="13" r="3.2" />
      </svg>
    ),
  },
  {
    title: "SSH terminal",
    desc: "An interactive shell with Esc, Tab, Ctrl, arrows, ANSI colors, copy/paste, and reconnect. SSH keys share the same profiles as SFTP.",
    icon: (
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" /><polyline points="6 9 9 12 6 15" /><line x1="12" y1="15" x2="16" y2="15" />
      </svg>
    ),
  },
  {
    title: "Unlimited connections",
    desc: "Free covers 3 saved connections. NexPort Pro removes the limit with a single one-time purchase — no subscription.",
    pro: true,
    icon: (
      <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21l1.18-6.88-5-4.87 7.1-1.01z" />
      </svg>
    ),
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="features" className="py-16 md:py-32">
      <div className="max-w-[1120px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">Features</p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            One app for every server.
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Native iOS file transfer — with the Files integration, security, and transfer guardrails you actually want.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.08 + index * 0.05 }}
              className="rounded-2xl border border-border bg-card p-6 text-left"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-accent-light">{feature.icon}</div>
                {feature.pro && (
                  <span className="text-[10px] font-bold uppercase tracking-wider gradient-bg text-white px-2 py-0.5 rounded-full">
                    Pro
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
