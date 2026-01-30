import "./globals.css";
import { AuthProvider } from "./context/Authcontext";

export const metadata = {
  title: "Skillsprint",
  description: "Skillsprint App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
