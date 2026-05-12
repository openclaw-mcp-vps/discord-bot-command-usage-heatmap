import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Bot Command Heatmap – Visualize Bot Performance",
  description:
    "Connect your Discord server and generate interactive heatmaps showing which bot commands are used when and where. Optimize your bot for 500+ member servers."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="7357e852-0efe-48a3-b6bb-49f418caf97d"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
