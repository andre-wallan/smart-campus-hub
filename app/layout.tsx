import "./globals.css";
import NavBar from "./components/NavBar";

export const metadata = {
  title: "Smart Campus Hub",
  description: "University student platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}