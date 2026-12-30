"use client";

import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

interface ImageZoomProps {
  src: string;
  /** Optional dark-theme variant; swapped by the `dark:` variant with no JS or flash. */
  darkSrc?: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

export default function ImageZoom({
  src,
  darkSrc,
  alt,
  className = "",
  width = 1200,
  height = 900,
}: ImageZoomProps) {
  const [open, setOpen] = useState(false);
  const [zoomSrc, setZoomSrc] = useState(src);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const handleOpen = useCallback((e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    e.preventDefault();
    // Zoom whichever variant is on screen.
    const dark = !!darkSrc && document.documentElement.classList.contains("dark");
    setZoomSrc(dark ? darkSrc : src);
    setOpen(true);
  }, [src, darkSrc]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") handleOpen(e);
    },
    [handleOpen],
  );

  const handleClose = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      close();
    },
    [close],
  );

  const modal = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-md cursor-zoom-out p-6 sm:p-12"
          onClick={handleClose}
        >
          <motion.img
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            src={zoomSrc}
            alt={alt}
            className="max-w-[90vw] max-h-[90vh] rounded-xl shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );

  const image = (imgSrc: string) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      role="button"
      tabIndex={0}
      aria-label={`Zoom into ${alt}`}
      className={`${className} cursor-zoom-in`}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      loading="lazy"
    />
  );

  return (
    <>
      {darkSrc ? (
        <>
          {/* Hidden variant is display:none, so lazy loading never fetches it. */}
          <span className="block dark:hidden">{image(src)}</span>
          <span className="hidden dark:block">{image(darkSrc)}</span>
        </>
      ) : (
        image(src)
      )}
      {mounted && createPortal(modal, document.body)}
    </>
  );
}
