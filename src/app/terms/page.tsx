import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use | NexPort",
  description: "Terms and conditions for using NexPort on iPhone and iPad.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsOfUse() {
  return (
    <>
      <Nav />
      <main className="max-w-[720px] mx-auto px-6 pt-32 pb-24">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Terms of Use</h1>
        <p className="text-sm text-dim mb-12">Last updated: December 29, 2026</p>

        <section className="prose-section">
          <p className="text-muted leading-relaxed mb-8">
            Please read these terms carefully before using NexPort. By downloading or
            using the app, you agree to be bound by these terms and the{" "}
            <a
              href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Apple Media Services Terms and the Apple Standard EULA
            </a>
            , where applicable.
          </p>

          <h2>License</h2>
          <p>
            NexPort is licensed to you, not sold. Your free download or Pro purchase
            grants you a personal, non-exclusive, non-transferable license to use
            NexPort on Apple-branded devices you own or control, subject to Apple&apos;s
            terms for App Store software.
          </p>

          <h2>Permitted use</h2>
          <p>You may use NexPort for personal and professional purposes. You may not:</p>
          <ul>
            <li>Reverse engineer, decompile, or disassemble the app except as allowed by law</li>
            <li>Redistribute, resell, or sublicense the app or Pro entitlement</li>
            <li>Use the app to access servers or data you are not authorized to access</li>
            <li>Use the app to transfer content you do not have the right to transfer</li>
            <li>Use the app in any way that violates applicable law</li>
          </ul>

          <h2>Free and Pro</h2>
          <p>
            The free version supports up to 3 saved connections with full access to every
            feature. NexPort Pro is a one-time non-consumable in-app purchase that removes
            the connection limit (unlimited saved connections). Pro is not a subscription.
            Pro access is tied to your Apple ID and can be restored via Restore Purchase in
            Settings.
          </p>

          <h2>Refunds</h2>
          <p>
            Purchases are handled by Apple. Refund requests must be submitted through
            Apple&apos;s standard App Store refund process; we cannot process payments or
            refunds directly.
          </p>

          <h2>Your servers, data, and responsibility</h2>
          <p>
            You are responsible for the servers you connect to, the credentials you enter,
            and the files you transfer — including having the right to access and move
            them. NexPort transfers files between your device and your servers; it is not a
            backup service. Keep independent backups of important data. See our{" "}
            <Link href="/privacy/">Privacy Policy</Link> for how the app handles data (it
            does not collect personal data).
          </p>

          <h2>Security</h2>
          <p>
            NexPort verifies SFTP/SSH host keys and uses strict TLS for FTPS, and it marks
            cleartext protocols (FTP, SMB, NFS, plain HTTP WebDAV, direct VNC) as
            unencrypted. You are responsible for choosing appropriate protocols for your
            security needs and for confirming host-key changes.
          </p>

          <h2>No warranty</h2>
          <p>
            NexPort is provided &quot;as is&quot; without warranty of any kind, express or
            implied. We do not warrant that connections or transfers will be
            uninterrupted, error-free, or compatible with every server configuration. Use
            of the app is at your own risk.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, NexPort and its developers shall not
            be liable for any indirect, incidental, special, consequential, or punitive
            damages arising from your use of the app, including data loss, even if
            advised of the possibility of such damages.
          </p>

          <h2>Updates</h2>
          <p>
            We may update NexPort from time to time through the App Store. Updates may
            add, modify, or remove features. Continued use after an update constitutes
            acceptance of the updated app.
          </p>

          <h2>Changes to these terms</h2>
          <p>
            We reserve the right to update these terms at any time. The updated version
            will be posted at this URL with a revised date. Continued use of NexPort
            after changes are posted constitutes your acceptance of the new terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms? Email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or visit{" "}
            <Link href="/support/">Support</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
