import "./globals.css";
import NavBar from "./components/NavBar";
import ThemeProviders from "./components/ThemeProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProviders>
          <NavBar />
          {children}
        </ThemeProviders>
      </body>
    </html>
  );
}