import "./globals.css";
import Nav from "./components/Nav";

export const metadata = {
  title: "Betnalal Woodcraft — Premium Modular Kitchens & Interiors",
  description: "Bespoke modular kitchens, wardrobes and interior woodwork. Crafted with German hardware, premium finishes and precision engineering. Tamil Nadu, India.",
  openGraph: {
    title: "Betnalal Woodcraft — Premium Modular Kitchens",
    description: "Bespoke modular kitchens, wardrobes and interior woodwork.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
