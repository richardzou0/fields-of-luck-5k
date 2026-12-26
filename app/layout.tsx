// The outer shell for every page, including the editor at /studio. The site's own layout,
// fonts and styles are in app/(site)/layout.tsx so they don't leak into the editor.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior: when Next.js moves between pages it lands on the target section
    // directly instead of smooth-scrolling there from the top.
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
