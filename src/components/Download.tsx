"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { asset } from "@/lib/asset";
import { PRIVACY_URL, SUPPORT_EMAIL, SUPPORT_URL, TERMS_URL } from "@/lib/site";
import StoreBadge from "./StoreBadge";

export default function Download() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="download" className="py-16 md:py-32 text-center">
      <div className="max-w-[560px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/app-icon-large.webp")}
            alt="NexPort"
            width={96}
            height={96}
            className="mx-auto mb-6 rounded-[22%]"
          />
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-4">
            Put your NAS in the Files app.
          </h2>
          <p className="text-muted text-lg leading-relaxed mt-4">
            NexPort — one iOS app for SFTP, FTP, SMB, WebDAV, NFS, SSH, and S3,
            with your servers in Files and credentials in your Keychain.
          </p>

          <div className="flex flex-col items-center gap-4 mt-8">
            <StoreBadge />
            <a href={SUPPORT_URL} className="text-sm text-dim hover:text-foreground transition-colors underline underline-offset-4">
              Help Center
            </a>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-sm text-dim hover:text-foreground transition-colors underline underline-offset-4">
              {SUPPORT_EMAIL}
            </a>
          </div>

          <p className="text-xs text-dim mt-4">
            <a href={PRIVACY_URL} className="hover:text-foreground transition-colors">Privacy</a>
            {" · "}
            <a href={TERMS_URL} className="hover:text-foreground transition-colors">Terms</a>
          </p>

          <p className="text-xs text-dim mt-2">
            iPhone &amp; iPad · iOS 17.0 or later
          </p>
        </motion.div>
      </div>
    </section>
  );
}
