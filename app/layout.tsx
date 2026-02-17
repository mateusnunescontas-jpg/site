import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nexa Dominus | Domine o Digital",
    template: "%s | Nexa Dominus",
  },
  description:
    "Criamos sites de alta performance, gerenciamos seu tráfego pago e analisamos seu negócio para gerar resultados reais.",
  keywords: [
    "criação de sites",
    "gestão de tráfego",
    "marketing digital",
    "google ads",
    "meta ads",
    "SEO",
    "análise de negócio",
    "Nexa Dominus",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Nexa Dominus",
    title: "Nexa Dominus | Domine o Digital",
    description:
      "Criamos sites de alta performance, gerenciamos seu tráfego pago e analisamos seu negócio para gerar resultados reais.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${plusJakarta.variable} antialiased bg-dark`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
