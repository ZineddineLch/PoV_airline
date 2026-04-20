import "./globals.css";

export const metadata = {
  title: "Air Food Innovation",
  description: "Smart AI Meal Recommendation System for Airlines",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
