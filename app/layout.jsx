import "./globals.css";

export const metadata = {
  title: "NOVA ARCADE — Virtual Gaming Lounge",
  description: "A skill-based arcade lounge. Play for fun, earn score points, and climb the leaderboard.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
