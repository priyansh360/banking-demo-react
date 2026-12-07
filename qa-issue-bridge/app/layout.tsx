import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "QA GitHub Issue Bridge",
  description: "Local MCP bridge for filing confirmed QA findings as GitHub issues.",
};

// Wraps the local bridge status page with its document metadata.
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
