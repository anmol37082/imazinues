import Header from "@/features/navigation/components/Header";
import Footer from "@/features/navigation/components/Footer";
import StructuredData from "@/features/seo/StructuredData";
import IntroLoader from "@/features/navigation/components/IntroLoader";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://imazineus.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Imazine Us | Creative Digital Marketing Agency",
  description: "Imazine Us is a creative digital marketing agency in Zirakpur, Punjab, helping brands grow through digital marketing, branding, content, and web services.",
  openGraph: {
    type: "website",
    siteName: "Imazine Us",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <IntroLoader />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PDP9MKSP"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PDP9MKSP');`}
        </Script>
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "ProfessionalService",
                "@id": `${siteUrl}/#business`,
                name: "Imazine Us",
                url: siteUrl,
                email: "hello@imazineus.com",
                telephone: ["+918264912163", "+918882043435"],
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "SCO 12, Srishti Plaza, Dhakoli, near Delhi World Public School",
                  addressLocality: "Zirakpur",
                  addressRegion: "Punjab",
                  addressCountry: "IN",
                },
                areaServed: ["Zirakpur", "Chandigarh", "Panchkula", "Mohali"],
              },
              {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                url: siteUrl,
                name: "Imazine Us",
                publisher: { "@id": `${siteUrl}/#business` },
                inLanguage: "en-IN",
              },
            ],
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
