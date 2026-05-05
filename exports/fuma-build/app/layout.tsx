import type { ReactNode } from 'react';
import { RootProvider } from 'fumadocs-ui/provider';
import 'fumadocs-ui/style.css';
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><title>Managed Care's Guide</title><meta name="description" content="Managed Care's Guide to ADHD Medication Safety" /></head>
      <body><RootProvider search={{ enabled: false }}>{children}</RootProvider></body>
    </html>
  );
}
