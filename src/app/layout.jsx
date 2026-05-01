import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { StaffAuthProvider } from "../context/StaffAuthContext";

export const metadata = {
  title: "Yangon United FC | Official Website",
  description: "Experience the pride, passion, and power of Yangon United FC.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StaffAuthProvider>
          <Navbar />
          <main style={{ paddingTop: '80px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {children}
          </main>
          <Footer />
        </StaffAuthProvider>
      </body>
    </html>
  );
}
