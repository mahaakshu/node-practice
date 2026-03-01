import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Akshay Mahadik | Revenue Marketing & ABM Leader",
  description:
    "Revenue Marketing & ABM Leader building scalable growth engines for enterprise tech and digital infrastructure.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>

        {/* NAVIGATION */}
        <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

            <div className="font-semibold">
              Akshay Mahadik
            </div>

            <div className="hidden md:flex gap-6 text-sm text-gray-600">
              <a href="#about" className="hover:text-black">About</a>
              <a href="#capabilities" className="hover:text-black">Capabilities</a>
              <a href="#impact" className="hover:text-black">Impact</a>
              <a href="#experience" className="hover:text-black">Experience</a>
              <a href="#tools" className="hover:text-black">Tools</a>
              <a href="#contact" className="hover:text-black">Contact</a>
            </div>

          </div>
        </nav>

        {/* CONTENT OFFSET SO NAV DOESN'T OVERLAP */}
        <div className="pt-20">
          {children}
        </div>

      </body>
    </html>
  );
}