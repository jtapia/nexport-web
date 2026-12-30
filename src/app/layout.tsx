import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

// Served under jtapia.dev/nexport (see next.config.ts basePath).
const siteUrl = "https://jtapia.dev/nexport";

const title = "NexPort — Your NAS in the Files app";
const description =
  "An iOS file-transfer client that puts your NAS and servers in the Files app. Browse WebDAV & SFTP from any app, plus FTP/FTPS/SMB/NFS/SSH/S3 in-app — no account, no telemetry, credentials stay in your Keychain.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "ios file manager",
    "sftp client ios",
    "webdav ios",
    "nas in files app",
    "ftp client",
    "ssh terminal ios",
    "smb nfs s3",
    "nexport",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "NexPort",
    title,
    description,
    images: [
      {
        url: "/app-icon-social.png",
        width: 1024,
        height: 1024,
        alt: "NexPort app icon",
      },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/app-icon-social.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${outfit.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "NexPort",
              operatingSystem: "iOS",
              applicationCategory: "UtilitiesApplication",
              offers: [
                {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                  name: "Free",
                },
                {
                  "@type": "Offer",
                  price: "29.99",
                  priceCurrency: "USD",
                  name: "NexPort Pro",
                },
              ],
              description,
              url: siteUrl,
              image: `${siteUrl}/app-icon-social.png`,
            }),
          }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
