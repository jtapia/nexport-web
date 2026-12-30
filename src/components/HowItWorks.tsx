"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import ImageZoom from "./ImageZoom";

const STEP_DURATION = 5000;

type Step = {
  label: string;
  desc: string;
  shot: string;
  darkShot?: string;
  width: number;
  height: number;
  alt: string;
};

const steps: Step[] = [
  {
    label: "Add your server",
    desc: "Tap + → Set Up a NAS… for guided Synology, QNAP, TrueNAS, Nextcloud, or Mac steps — or Find Devices on Wi‑Fi to discover SFTP, FTP, SMB, WebDAV, and NFS nearby.",
    shot: "/shots/add-connection.webp",
    darkShot: "/shots/add-connection-dark.webp",
    width: 1170,
    height: 2532,
    alt: "NexPort add-connection menu listing each protocol, plus Set Up a NAS… and Find Devices on Wi‑Fi",
  },
  {
    label: "Show in Files",
    desc: "Turn on Show in Files on a WebDAV or SFTP connection. NexPort registers it as a File Provider so it appears under Files → Browse → NexPort.",
    shot: "/shots/show-in-files.webp",
    width: 1290,
    height: 2796,
    alt: "NexPort connection editor with the Show in Files toggle enabled",
  },
  {
    label: "Use it from any app",
    desc: "Open, create, rename, and delete from the Files app — and attach remote files in Mail, Pages, and anywhere else. Larger downloads hand off to NexPort.",
    shot: "/shots/any-app.webp",
    width: 1290,
    height: 2796,
    alt: "Mail's Attach File picker browsing remote files on a NexPort Home NAS",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [step, setStep] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((current) => (current + 1) % steps.length);
    }, STEP_DURATION);
    return () => clearInterval(id);
  }, [cycleKey]);

  function selectStep(index: number) {
    setStep(index);
    setCycleKey((current) => current + 1);
  }

  const current = steps[step];

  return (
    <section ref={ref} id="how-it-works" className="py-16 md:py-28 text-center">
      <div className="max-w-[980px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-3">
            How It Works
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
            Connect. Toggle.
            <span className="block md:inline md:ml-2 gradient-text">Use it anywhere.</span>
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto mb-10">
            From an empty connection list to your NAS in the Files app — the same screens you see in NexPort.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex gap-2 justify-center mb-8 flex-nowrap md:flex-wrap">
            {steps.map((item, index) => (
              <button
                key={item.label}
                onClick={() => selectStep(index)}
                className={`px-3 sm:px-4 py-2 rounded-full text-[13px] sm:text-sm font-medium whitespace-nowrap border transition-[background-color,border-color,color,box-shadow] duration-200 ${
                  index === step
                    ? "gradient-bg text-white border-transparent shadow-md shadow-accent/20"
                    : "text-muted hover:text-foreground bg-card border-border hover:border-border-light"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="rounded-3xl border border-border bg-card overflow-hidden text-left">
            <div className="bg-surface/60 border-b border-border p-4 sm:p-6 md:p-8 flex justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.shot}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl overflow-hidden w-full max-w-[280px]"
                >
                  <ImageZoom
                    src={asset(current.shot)}
                    darkSrc={current.darkShot && asset(current.darkShot)}
                    alt={current.alt}
                    width={current.width}
                    height={current.height}
                    className="w-full h-auto block"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full gradient-bg text-white text-sm font-bold">
                  {step + 1}
                </span>
                <h3 className="text-lg font-semibold">{current.label}</h3>
              </div>
              <div className="min-h-[3.5rem]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={step}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="text-muted text-base leading-relaxed"
                  >
                    {current.desc}
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="mt-5 h-1.5 rounded-full bg-surface overflow-hidden">
                <motion.div
                  key={cycleKey + "-" + step}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: STEP_DURATION / 1000, ease: "linear" }}
                  className="h-full gradient-bg"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
