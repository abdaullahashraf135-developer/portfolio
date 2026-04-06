import "../src/styles/globals.css";
import Navbar from "../src/components/Navbar";
import Footer from "../src/components/Footer";
import { Exo } from "next/font/google";

const exo = Exo({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800", "900"],
    variable: "--font-exo",
});

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${exo.variable} font-sans`}>
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}
