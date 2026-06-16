import "./globals.css";

export const metadata = {
  title: "Fortuna Suites",
  description: "Hotel booking UI remake inspired by luxury hospitality flows",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
