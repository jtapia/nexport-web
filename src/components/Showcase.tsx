"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { asset } from "@/lib/asset";
import ImageZoom from "./ImageZoom";

type Shot = {
  src: string;
  darkSrc?: string;
  width: number;
  height: number;
  alt: string;
  eyebrow: string;
  title: string;
  desc: string;
};

// Real NexPort screenshots (personal names, hosts, and usernames replaced),
// except the two Apple Files / document-picker scenes, which can't be
// captured from inside the app and stay as illustrations.
const shots: Shot[] = [
  {
    src: "/shots/nas-in-files.webp",
    width: 1290,
    height: 2796,
    alt: "iOS Files app Browse list showing NexPort with a Home NAS over WebDAV and a Mac mini over SFTP",
    eyebrow: "Apple Files",
    title: "Your NAS, right in Browse.",
    desc: "Turn on Show in Files for a WebDAV or SFTP connection and it appears under Files → Browse → NexPort. Open, create, rename, and delete there — files up to 100 MB finish in Files, larger downloads hand off to NexPort.",
  },
  {
    src: "/shots/any-app.webp",
    width: 1290,
    height: 2796,
    alt: "Mail's Attach File picker browsing remote files on a NexPort Home NAS",
    eyebrow: "Use from any app",
    title: "Open and attach from anywhere.",
    desc: "Because NexPort is a File Provider, your server shows up in the document picker across iOS — attach a file in Mail, edit in Pages, import into any app that reads from Files.",
  },
  {
    src: "/shots/add-connection.webp",
    darkSrc: "/shots/add-connection-dark.webp",
    width: 1170,
    height: 2532,
    alt: "NexPort add-connection menu listing each protocol, plus Set Up a NAS… and Find Devices on Wi‑Fi",
    eyebrow: "Find devices",
    title: "Discover servers on Wi‑Fi.",
    desc: "Find Devices scans your local network for SFTP, FTP, SMB, WebDAV, and NFS. Or use Set Up a NAS… for guided steps for Synology, QNAP, TrueNAS, Nextcloud, and Mac Remote Login / File Sharing.",
  },
  {
    src: "/shots/browse.webp",
    darkSrc: "/shots/browse-dark.webp",
    width: 1170,
    height: 2532,
    alt: "NexPort browsing a Mac mini's home folder over SFTP, with a download button on every folder and a breadcrumb bar",
    eyebrow: "Browse",
    title: "A real file browser.",
    desc: "Folders and files with dates and sizes, one-tap downloads, and a breadcrumb bar to jump back up the tree. Switch between list and grid, sort by name, size, or date, and show hidden files when you need them.",
  },
  {
    src: "/shots/connection-security.webp",
    width: 1170,
    height: 2532,
    alt: "NexPort connection editor with Save password in Keychain, a plain-FTP encryption warning, and Require Face ID to Connect",
    eyebrow: "Secure by default",
    title: "Verified keys. Keychain creds.",
    desc: "SFTP and SSH verify host keys — a changed key is blocked until you confirm it. FTPS uses strict TLS with no silent downgrade. Passwords and private keys stay in the iOS Keychain, and any connection can require Face ID.",
  },
  {
    src: "/shots/transfers-history.webp",
    darkSrc: "/shots/transfers-history-dark.webp",
    width: 1170,
    height: 2532,
    alt: "NexPort Transfers screen with an Ask conflict policy, an empty queue, and a completed download in History",
    eyebrow: "Transfers you can trust",
    title: "A queue that tells you the truth.",
    desc: "Multi-select uploads and downloads with progress, cancel, retry, and conflict handling. Photo Backup sends your camera roll to a saved server, month by month, while NexPort is open.",
  },
];

export default function Showcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="in-action"
      className="py-16 md:py-32 bg-gradient-to-b from-background via-surface to-background"
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">
            See It In Action
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            The real NexPort app.
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Native iOS, built around the Files app — exactly what you get after install.
          </p>
        </motion.div>

        <div className="mt-14 space-y-16 md:space-y-24">
          {shots.map((shot, index) => (
            <motion.div
              key={shot.src}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + index * 0.1 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-last" : ""
              }`}
            >
              <div className="flex justify-center">
                <div className="w-full max-w-[280px] rounded-[2rem] border border-border-light shadow-2xl shadow-accent/10 bg-card p-2 sm:p-2.5">
                  <ImageZoom
                    src={asset(shot.src)}
                    darkSrc={shot.darkSrc && asset(shot.darkSrc)}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    className="w-full h-auto block rounded-[1.6rem]"
                  />
                </div>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">
                  {shot.eyebrow}
                </p>
                <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-3">
                  {shot.title}
                </h3>
                <p className="text-lg text-muted leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {shot.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
