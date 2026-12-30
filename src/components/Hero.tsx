"use client";

import { motion } from "framer-motion";
import { asset } from "@/lib/asset";
import { HOME } from "@/lib/site";
import ImageZoom from "./ImageZoom";

const proofItems = [
  { label: "Free tier", value: "3 connections" },
  { label: "Privacy", value: "Data not collected" },
  { label: "In Files", value: "WebDAV & SFTP" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-[60px] overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(14,165,163,0.20), transparent 55%), radial-gradient(ellipse 50% 40% at 100% 40%, rgba(56,189,248,0.12), transparent 50%)",
        }}
      />

      <div className="relative max-w-[1120px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-accent-light bg-accent/10 border border-accent/20 px-3.5 py-1.5 rounded-full mb-6"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/app-icon.webp")} alt="" width={16} height={16} className="rounded-[4px]" />
            NexPort for iPhone &amp; iPad
          </motion.div>

          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] mb-5">
            Your NAS,
            <br />
            <span className="gradient-text">in the Files app.</span>
          </h1>

          <p className="text-lg text-muted leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            NexPort puts your servers in iOS. Browse WebDAV and SFTP right from
            the Files app — then open, edit, and share remote files in any app.
            FTP, FTPS, SMB, NFS, SSH, and S3 live in-app. No account, no
            telemetry.
          </p>

          <div className="flex flex-row items-center lg:items-start gap-3 mb-8 w-full">
            <a
              href={`${HOME}#how-it-works`}
              className="gradient-bg text-white w-full sm:flex-1 px-4 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:-translate-y-0.5 transition-all"
            >
              See How It Works
            </a>
            <a
              href={`${HOME}#pricing`}
              className="w-full sm:flex-1 px-4 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base border border-border-light bg-card hover:bg-card-hover transition-colors text-center"
            >
              See Pricing
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 text-left">
            {proofItems.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-card/80 px-4 py-3 backdrop-blur-sm"
              >
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-dim leading-none mb-2">
                  {item.label}
                </span>
                <span className="block mt-1 font-semibold text-[11px] md:text-[14px]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex justify-center lg:order-last"
        >
          <div className="w-full max-w-[300px] rounded-[2.2rem] border border-border-light shadow-2xl shadow-black/20 dark:shadow-black/60 bg-card p-2 sm:p-2.5 animate-[float_5s_ease-in-out_infinite]">
            <ImageZoom
              src={asset("/shots/connections.webp")}
              darkSrc={asset("/shots/connections-dark.webp")}
              alt="NexPort Connections screen listing saved FTP, SFTP, SMB, and VNC servers, with a Mac mini grouping two connections"
              width={1170}
              height={2532}
              className="w-full h-auto block rounded-[1.7rem]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
