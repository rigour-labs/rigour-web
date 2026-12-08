import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rigour.run"),
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }, { url: "/icon.png", type: "image/png" }],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
  title: {
    default: "Rigour | Briefs your coding agent before it edits",
    template: "%s | Rigour Labs"
  },
  description: "Rigour briefs your coding agent before it edits, using your team's own review history: up to three items per file from your repo rules and past reviews, each with its source. Works with Claude Code, Cursor and Codex. MIT, v7.3.0.",
  keywords: [
    "Rigour",
    "Rigour CLI",
    "Rigour Labs",
    "coding agent briefing",
    "AI code review",
    "team review history",
    "pull request review",
    "GitHub Action code review",
    "Claude Code",
    "Cursor",
    "Codex",
    "MCP server",
    "Model Context Protocol",
    "PostgreSQL team memory",
    "open source",
    "MIT"
  ],
  authors: [{ name: "Rigour Labs", url: "https://rigour.run" }],
  creator: "Rigour Labs",
  publisher: "Rigour Labs",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://rigour.run",
  },
  openGraph: {
    title: "Rigour | Briefs your coding agent before it edits",
    description: "Before an edit: up to three items for that file from your repo rules and past reviews, each with its source. After merge: later fixes and reverts go to a person to decide what becomes a lesson. Team memory in your own Postgres.",
    url: "https://rigour.run",
    siteName: "Rigour Labs",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@rigour_labs",
    creator: "@rigour_labs",
    title: "Rigour | Briefs your coding agent before it edits",
    description: "Before an edit: up to three cited items for that file from your team's rules and past reviews. New in 7.3.0: PR review as a GitHub Action in one command. MIT.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: "Technology",
  verification: {
    // Add your verification codes when available
    // google: 'your-google-verification-code',
  },
  other: {
    'llms.txt': '/llms.txt',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="shortcut icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground overflow-x-hidden`}
      >
        <div className="fixed inset-0 bg-grid pointer-events-none -z-10" />
        <div className="fixed inset-0 bg-gradient-to-tr from-accent/5 via-transparent to-purple-500/5 pointer-events-none -z-10" />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Rigour Labs",
              "url": "https://rigour.run",
              "logo": "https://rigour.run/logo.png",
              "sameAs": [
                "https://github.com/rigour-labs",
                "https://twitter.com/rigour_labs",
                "https://www.npmjs.com/package/@rigour-labs/cli"
              ],
              "description": "Rigour briefs your coding agent before it edits, using your team's own review history.",
              "foundingDate": "2025",
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "hello@rigour.run",
                "contactType": "customer support"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Rigour Labs",
              "url": "https://rigour.run",
              "description": "Rigour briefs your coding agent before it edits, using your team's own review history. Works with Claude Code, Cursor and Codex."
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Rigour CLI",
              "applicationCategory": "DeveloperApplication",
              "operatingSystem": "Windows, macOS, Linux",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "description": "Rigour briefs your coding agent before it edits, using your team's own review history: up to three items per file from repo rules and lessons from past reviews, each with its source. Works with Claude Code, Cursor and Codex.",
              "softwareVersion": "7.3.0",
              "license": "https://opensource.org/licenses/MIT",
              "url": "https://github.com/rigour-labs/rigour",
              "downloadUrl": "https://www.npmjs.com/package/@rigour-labs/cli",
              "author": {
                "@type": "Organization",
                "name": "Rigour Labs",
                "url": "https://rigour.run"
              },
              "featureList": [
                "Briefing before an edit: up to three items per file, each with its source",
                "Lessons from your team's past reviews and your repository's own rules",
                "After merge: later fixes on the same lines and reverts shown to a person to decide",
                "Team memory in your own PostgreSQL database",
                "PR review as a GitHub Action with one command (rigour setup --github --open-pr)",
                "Works with Claude Code, Cursor and Codex",
                "MIT licensed"
              ],
              "softwareRequirements": "Node.js 22.13+"
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is Rigour?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Rigour briefs your coding agent before it edits, using your team's own review history. Before an edit it gives the agent up to three items for that file, from your repository's rules and lessons from past reviews, each with its source. It is open source under the MIT license; the current version is 7.3.0."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How does Rigour learn from past reviews?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "After a merge, a later fix on the same lines or a revert is brought to a person as evidence. That person decides what becomes a lesson; nothing is promoted on its own."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Where does team memory live?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Lessons are kept on each machine by default. With a team database, they live in your own PostgreSQL database and reach teammates after someone approves them. Only lessons from the team's own repositories are sent."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Does Rigour send my code to external servers?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The checks run on your machine. Code leaves only for a model you choose: your agent's own CLI for the reviewer, or a provider you give a key to. Telemetry is off unless you opt in, and never includes code."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Which coding agents does Rigour work with?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Claude Code, Cursor and Codex. Try it on a branch with: npx @rigour-labs/cli review --base origin/main. New in 7.3.0: PR review as a GitHub Action with one command, rigour setup --github --open-pr."
                  }
                }
              ]
            })
          }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
