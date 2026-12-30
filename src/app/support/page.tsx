import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { HOME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support | NexPort",
  description:
    "Get help with NexPort — connecting to a NAS, Show in Files, host keys, transfers, Photo Backup, the SSH terminal, and Pro.",
  alternates: {
    canonical: "/support/",
  },
};

export default function Support() {
  return (
    <>
      <Nav />
      <main className="max-w-[720px] mx-auto px-6 pt-32 pb-24">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Support</h1>
        <p className="text-sm text-dim mb-12">We&apos;re here to help</p>

        <section className="prose-section">
          <p className="text-muted leading-relaxed mb-8">
            NexPort connects your iPhone or iPad to your NAS and servers and puts WebDAV
            and SFTP right in the Files app. If something feels stuck, start here — or
            email us and we&apos;ll help.
          </p>

          <h2>Contact us</h2>
          <p>
            Bug reports, questions, and feature ideas:{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. We aim to reply within
            two business days, and the same day for data-loss or security issues. When
            reporting a connection issue, mention your device and iOS version, the protocol
            (SFTP, FTP, SMB, WebDAV, NFS, S3…), the server or NAS type, and the exact error
            message.
          </p>
          <p>
            Please <strong>never</strong> send passwords, private keys, or other secrets — we
            never need them to help, and NexPort keeps them only in your device&apos;s
            Keychain.
          </p>

          <h2>Getting started</h2>
          <ol className="list-decimal pl-5 text-muted space-y-2 mb-4">
            <li>Tap <strong>+</strong> to add a connection, or <strong>Set Up a NAS…</strong> for guided Synology, QNAP, TrueNAS, Nextcloud, or Mac steps.</li>
            <li>Allow <strong>Local Network</strong> when iOS asks — NexPort needs it to reach servers on your Wi‑Fi and to use Find Devices.</li>
            <li>Enter the host, user name, and password (or add an SSH key), then Connect.</li>
            <li>For WebDAV or SFTP, turn on <strong>Show in Files</strong> to browse the connection in the Files app.</li>
          </ol>
          <p>
            More detail on the home page:{" "}
            <a href={`${HOME}#how-it-works`}>How it works</a> and{" "}
            <a href={`${HOME}#faq`}>FAQ</a>.
          </p>

          <h2>I can&apos;t connect</h2>
          <ul>
            <li>Tap <strong>Why can&apos;t I connect?</strong> on a failed connection for a checklist of tips.</li>
            <li>For local servers, make sure your device and the server are on the same Wi‑Fi or Ethernet network.</li>
            <li>Check <strong>Settings → Privacy &amp; Security → Local Network</strong> and ensure NexPort is allowed.</li>
            <li>Confirm the host, port, and protocol — and that the service is enabled on the server (e.g. SMB File Sharing or SFTP Remote Login on a Mac).</li>
            <li>VPNs or strict firewalls can block discovery — try disabling them briefly to test.</li>
          </ul>

          <h2>Show in Files isn&apos;t working</h2>
          <ul>
            <li>Show in Files is available for <strong>WebDAV and SFTP</strong> connections only.</li>
            <li>For SFTP, connect once in NexPort first and trust the host key.</li>
            <li>Files asks you to unlock each connection in NexPort with Face ID or your passcode; the unlock lasts 5 minutes and only while the device is unlocked.</li>
            <li>Passphrase-protected SSH keys stay app-only — use a password or an unencrypted key for Files.</li>
            <li>Files up to 100 MB finish in Files; larger downloads hand off to NexPort, and uploads over 100 MB should be started from NexPort.</li>
          </ul>

          <h2>Host key changed or rejected</h2>
          <p>
            SFTP and SSH verify host keys on first connect. If a key later changes,
            NexPort blocks the connection until you confirm the new key — this protects you
            against impersonation. Only confirm a changed key if you know why it changed
            (for example, you rebuilt the server).
          </p>

          <h2>Transfers are slow or stuck</h2>
          <ul>
            <li>Open the <strong>Transfers</strong> tab to see progress, retry, or cancel items.</li>
            <li>iOS limits background work — keep NexPort open while large transfers finish.</li>
            <li>On a conflict, NexPort asks whether to replace, keep both, or cancel rather than overwriting silently.</li>
          </ul>

          <h2>Photo Backup</h2>
          <p>
            Go to <strong>Settings → Photo Backup</strong>, pick a saved connection, allow
            Photo Library access, and tap Back Up Now. Photos upload into month folders
            under the remote path you choose while NexPort is open. Progress shows in the
            Transfers tab.
          </p>

          <h2>SSH terminal</h2>
          <p>
            The terminal supports Esc, Tab, Ctrl, arrows, ANSI colors, copy/paste, and
            reconnect. SSH keys use the same saved profiles as SFTP. Passphrase-protected
            SSH keys stay in-app and are not available to the Files integration.
          </p>

          <h2>Pro purchase and restore</h2>
          <p>
            NexPort is free for up to 3 saved connections. NexPort Pro is a one-time App
            Store purchase that removes the limit (unlimited connections) — there is no
            subscription. Use <strong>Restore Purchase</strong> in Settings if you reinstall
            or move to a new device on the same Apple ID. Refunds are handled by Apple, not
            through this site.
          </p>

          <h2>Privacy</h2>
          <p>
            NexPort has no account and collects no personal data. Credentials stay in the
            iOS Keychain and files travel only to the servers you configure. Read the full{" "}
            <Link href="/privacy/">Privacy Policy</Link> and{" "}
            <Link href="/terms/">Terms of Use</Link>.
          </p>

          <h2>App Store review</h2>
          <p>
            NexPort connects to the reviewer&apos;s own servers. A reachable SFTP/WebDAV
            test endpoint can be provided for the review period on request — email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Alternatively, enable
            File Sharing (SMB) or Remote Login (SFTP) on a Mac and connect via{" "}
            <strong>Set Up a NAS…</strong> or Find Devices.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
