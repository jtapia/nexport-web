"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const points = [
  {
    title: "Built around the Files app",
    desc: "Not a walled-off FTP utility. Flip Show in Files and your NAS behaves like any other location in iOS — usable from Mail, Pages, and every app that reads from Files.",
  },
  {
    title: "Every protocol in one place",
    desc: "SFTP, FTP, FTPS, SMB, WebDAV, NFS, SSH, and S3-compatible storage — saved as profiles with the same connection manager, host-key trust, and Keychain-backed credentials.",
  },
  {
    title: "Private by design",
    desc: "No account and no telemetry. Credentials and files stay on your device and travel only to the servers you configure. Cleartext protocols are clearly marked and ask before connecting.",
  },
];

export default function Why() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 md:py-32 text-center bg-gradient-to-b from-background via-surface to-background">
      <div className="max-w-[1120px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">Why NexPort</p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            Your servers. Your device. Your keys.
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            For developers, sysadmins, and power users who want their NAS and servers to feel native on iOS — not bolted on.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {points.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.12 + index * 0.08 }}
              className="rounded-2xl border border-border bg-card p-7 text-left"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent-light text-sm font-bold">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
