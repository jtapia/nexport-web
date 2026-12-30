"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import StoreBadge from "./StoreBadge";

const freeFeatures = [
  "Up to 3 saved connections",
  "All protocols: SFTP, FTP, FTPS, SMB, WebDAV, NFS, SSH, S3",
  "Show in Files for WebDAV & SFTP",
  "Find Devices + guided NAS setup",
  "Transfers with progress, retry & conflicts",
  "SSH terminal and Photo Backup",
];

const proFeatures = [
  { text: "Everything in Free, plus:", star: false },
  { text: "Unlimited saved connections", star: true },
  { text: "No 4th-connection paywall", star: true },
  { text: "One-time purchase — no subscription", star: true },
  { text: "Restores across your devices (same Apple ID)", star: true },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="pricing" className="py-16 md:py-32 text-center">
      <div className="max-w-[1120px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">Pricing</p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            <span className="block">Free for three servers.</span>
            <span className="block md:inline"> Unlock the rest once.</span>
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto">
            Every feature works on the free tier — only the connection count is
            capped. NexPort Pro removes the limit for a one-time $29.99, no
            subscription.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[860px] mx-auto mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl p-9 text-center"
          >
            <h3 className="text-xl font-semibold mb-2">Free</h3>
            <div className="text-5xl font-extrabold tracking-tight">$0</div>
            <span className="text-sm text-dim">forever</span>
            <p className="mt-4 text-sm text-muted leading-relaxed">
              The whole app — every protocol, Files integration, terminal, and backup — on up to three connections.
            </p>

            <ul className="text-left mt-6 mb-7 space-y-0">
              {freeFeatures.map((feature) => (
                <li key={feature} className="text-sm text-muted py-2 border-b border-border flex items-center gap-2.5 last:border-b-0">
                  <span className="text-sync font-bold shrink-0">&#10003;</span>
                  {feature}
                </li>
              ))}
            </ul>

            <StoreBadge />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="bg-gradient-to-b from-accent/5 to-card border border-accent/30 rounded-2xl p-9 text-center relative"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-bg text-white text-xs font-bold px-4 py-1 rounded-full">
              Pay Once, Own It
            </div>

            <h3 className="text-xl font-semibold mb-2">Pro</h3>
            <div className="text-5xl font-extrabold tracking-tight gradient-text mb-0.5">$29.99</div>
            <span className="text-sm text-dim">one-time in-app purchase</span>
            <p className="mt-3 text-sm font-medium text-accent-light">
              Non-consumable — buy it once, keep it.
            </p>
            <p className="mt-4 text-sm text-muted leading-relaxed">
              For anyone managing more than three servers — and anyone who hates subscriptions.
            </p>

            <ul className="text-left mt-6 mb-7 space-y-0">
              {proFeatures.map((feature) => (
                <li key={feature.text} className="text-sm text-muted py-2 border-b border-border flex items-center gap-2.5 last:border-b-0">
                  <span className={`font-bold shrink-0 ${feature.star ? "text-accent-light" : "text-sync"}`}>
                    {feature.star ? "\u2605" : "\u2713"}
                  </span>
                  {feature.text}
                </li>
              ))}
            </ul>

            <StoreBadge />

            <p className="mt-4 text-xs text-dim leading-relaxed">
              One-time App Store purchase. No subscription. No NexPort account. Restore Purchase lives in Settings.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
