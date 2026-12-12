import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PQchat — Global Chat, Communities & Media Archive",
  description: "Live global chatbox, user-created communities with custom homepages, and filterable audio, video & media archives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
