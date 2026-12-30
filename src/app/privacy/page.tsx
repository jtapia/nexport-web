import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SITE_ORIGIN, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | NexPort",
  description:
    "NexPort has no account and collects no personal data. Credentials stay in the iOS Keychain and files travel only to the servers you configure.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPolicy() {
  return (
    <>
      <Nav />
      <main className="max-w-[720px] mx-auto px-6 pt-32 pb-24">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Privacy Policy</h1>
        <p className="text-sm text-dim mb-12">Last updated: December 29, 2026</p>

        <section className="prose-section">
          <p className="text-muted leading-relaxed mb-8">
            NexPort is built with privacy as a core principle. This policy explains what
            the app and this website do with your information — and, more importantly,
            what they do not. NexPort&apos;s App Store privacy label is{" "}
            <strong>Data Not Collected</strong>.
          </p>

          <h2>No data collection</h2>
          <p>
            NexPort does not collect, transmit, or store any personal data on our
            servers. It has no account system, no login, and no servers of ours that
            your files pass through. There are no analytics, no advertising, no crash
            reporters that phone home, and no third-party tracking SDKs.
          </p>

          <h2>Your servers and files</h2>
          <p>
            NexPort connects to servers you configure — your NAS, Mac, or other
            computers — over SFTP, FTP, FTPS, SMB, WebDAV, NFS, SSH, and S3-compatible
            storage. Files move directly between your device and those servers. They
            never pass through NexPort servers or any cloud of ours.
          </p>
          <p>
            NexPort is primarily designed for servers on your local network, though it
            can reach any server you can address. Encrypted protocols (SFTP, SSH, FTPS,
            HTTPS WebDAV, S3 over TLS) stay encrypted. Cleartext protocols (FTP, SMB,
            NFS, direct VNC, plain HTTP WebDAV) are clearly marked and ask before
            connecting; plain HTTP WebDAV is limited to local servers.
          </p>

          <h2>Credentials and keys</h2>
          <p>
            Passwords and private keys are stored in the iOS Keychain. Host keys for
            SFTP and SSH are verified on first connection (trust on first use); if a
            host key later changes, NexPort blocks the connection until you confirm the
            change.
          </p>

          <h2>Local Network permission</h2>
          <p>
            To reach servers on your Wi‑Fi or Ethernet and to use Find Devices, iOS may
            ask for Local Network access. NexPort uses it only to discover and connect to
            servers you choose; it is not used to contact us.
          </p>

          <h2>Apple Files integration</h2>
          <p>
            When you enable <strong>Show in Files</strong> on a WebDAV or SFTP
            connection, NexPort registers a File Provider so the connection appears in
            the iOS Files app. This runs on your device; no file contents or listings are
            sent to us. Files asks you to unlock the connection in NexPort before using
            it, and the unlock is time-limited.
          </p>

          <h2>Photo Backup</h2>
          <p>
            Photo Backup is optional. If you enable it, NexPort uploads the photos (and,
            if you choose, videos) from your camera roll to the server you selected. The
            photos are sent only to that server — never to us. Photo Library access is
            requested only when you turn the feature on.
          </p>

          <h2>What stays on your device</h2>
          <p>The following is stored locally on your device:</p>
          <ul>
            <li>Saved connection profiles (name, host, port, user name, protocol, options)</li>
            <li>Credentials and keys in the iOS Keychain — never written to logs or exports</li>
            <li>Trusted host-key fingerprints and connection preferences</li>
            <li>Files you download, until you move, export, or delete them</li>
            <li>Pro entitlement state via Apple&apos;s StoreKit (not a license flag we host)</li>
          </ul>

          <h2>Optional iCloud sync</h2>
          <p>
            If you turn on <strong>Sync Connections via iCloud</strong> in Settings (off by
            default), your connection profiles — name, host, port, user name, protocol, and
            options — are kept in your own private iCloud storage so your other devices
            receive them. Passwords and private keys are never synced. We cannot read your
            iCloud data.
          </p>

          <h2>Your choices</h2>
          <ul>
            <li>Delete any saved connection, along with its Keychain credentials, from within the app.</li>
            <li>Delete downloaded files from the app&apos;s storage.</li>
            <li>Removing the app removes its on-device data, following standard iOS behavior.</li>
          </ul>

          <h2>Purchases</h2>
          <p>
            NexPort Pro is a one-time non-consumable in-app purchase through the App
            Store. Payment is processed entirely by Apple; we do not see your payment
            details. For what Apple collects, see{" "}
            <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
              Apple&apos;s Privacy Policy
            </a>
            .
          </p>

          <h2>This website</h2>
          <p>
            The marketing site at{" "}
            <a href={`${SITE_ORIGIN}/nexport/`}>{SITE_ORIGIN}/nexport</a> may be served
            through standard hosting logs. The site stores an optional light/dark theme
            preference in your browser&apos;s <code>localStorage</code>. We do not use
            advertising cookies or third-party tracking pixels on this site.
          </p>

          <h2>Children&apos;s privacy</h2>
          <p>
            NexPort does not knowingly collect data from anyone, including children under
            13. The app collects no personal data by design.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The revised version will be posted
            at this URL with an updated date. Continued use of NexPort after changes are
            posted constitutes acceptance of the updated policy.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about privacy:{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. For product help, see
            our <Link href="/support/">Support</Link> page and{" "}
            <Link href="/terms/">Terms of Use</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
