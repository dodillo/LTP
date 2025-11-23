import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import { MotionProvider } from "@/components/motion-provider"
import { AmbientBackground } from "@/components/ambient-background"
import { BrandAura } from "@/components/brand-aura"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "La Tulipe Turquoise - Artisanal Floristry in Morocco",
  description: "Handcrafted floral artistry with concierge delivery across Kenitra and Rabat.",
  generator: "v0.app",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${geist.className} ${geistMono.className} font-sans antialiased`}>
        <MotionProvider>
          <div className="relative min-h-screen overflow-hidden bg-background">
            <AmbientBackground />
            <BrandAura />
            <Header />
            {children}
            <Footer />
          </div>
        </MotionProvider>
        <Toaster />
        <div id="google_translate_element" className="fixed bottom-4 right-4 z-[5] hidden" />
        <Script
          id="google-translate-setup"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function ensureFrenchDefault(){
                var hasCookie = document.cookie.indexOf('googtrans=') !== -1;
                if(!hasCookie){
                  document.cookie = 'googtrans=/en/fr;path=/;';
                  document.cookie = 'googtrans=/en/fr;domain=' + window.location.hostname + ';path=/;';
                }
              })();
              function googleTranslateElementInit() {
                new google.translate.TranslateElement({
                  pageLanguage: 'en',
                  includedLanguages: 'en,fr,ar',
                  autoDisplay: false
                }, 'google_translate_element');
                if (typeof window.setGoogleTranslateLanguage === 'function') {
                  window.setGoogleTranslateLanguage('fr');
                }
              }
              (function() {
                const gtScript = document.createElement('script');
                gtScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
                gtScript.defer = true;
                document.body.appendChild(gtScript);
              })();
              window.setGoogleTranslateLanguage = function(lang) {
                const combo = document.querySelector('select.goog-te-combo');
                if (combo) {
                  combo.value = lang;
                  combo.dispatchEvent(new Event('change'));
                  return;
                }
                document.cookie = 'googtrans=/en/' + lang + ';path=/;';
                document.cookie = 'googtrans=/en/' + lang + ';domain=' + window.location.hostname + ';path=/;';
                location.reload();
              };
            `,
          }}
        />
        <Analytics />
      </body>
    </html>
  )
}
