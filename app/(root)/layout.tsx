export const metadata = { title: "Sekstament" };
export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body style={{ background: "#0a0708", color: "#f4ebe6", fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
