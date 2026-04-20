import { Poppins } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/store/provider";
import AuthGate from "@/components/AuthGate";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Police principale chargee via Google Fonts.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata = {
  title: "Portfolio Next.js",
  description: "Portfolio avec Next.js, API, Redux et authentification",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body>
        {/* Le provider Redux rend le store disponible partout. */}
        <StoreProvider>
          {/* Point d extension pour une future garde globale cote client. */}
          <AuthGate>
            <Header />
            {children}
            <Footer />
          </AuthGate>
        </StoreProvider>
      </body>
    </html>
  );
}
