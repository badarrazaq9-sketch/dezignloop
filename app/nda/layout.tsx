// app/nda/layout.tsx
// NDA signing pages are never indexed (robots.ts also disallows /nda/).
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Non-Disclosure Agreement',
  robots: { index: false, follow: false },
};

export default function NdaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
