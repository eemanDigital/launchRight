const SITE_URL = "https://juristech.com.ng";

export const metadata = {
  title: {
    absolute: "Business Launch — Juris Technology Limited",
  },
  description:
    "Don't just register your business. Get it ready to do business. Two coordinated launch packages: Business Name Launch ₦199,000 and Private Limited Company Launch ₦249,000 — registration, legal documents, a four-page website, one customer tool and 60-day support.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Business Launch — Juris Technology Limited",
    description:
      "Don't just register your business. Get it ready to do business. Two packages: Business Name Launch ₦199,000 and Private Limited Company Launch ₦249,000. Legal foundation, professional presence and one customer tool handled by one team.",
    url: `${SITE_URL}/business-launch`,
    siteName: "JurisTech",
    type: "website",
    locale: "en_NG",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Launch — Juris Technology Limited",
    description:
      "Don't just register your business. Get it ready to do business. Two packages: Business Name Launch ₦199,000 and Private Limited Company Launch ₦249,000. Legal foundation, professional presence and one customer tool handled by one team.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: `${SITE_URL}/business-launch`,
  },
};

export default function BusinessLaunchLayout({ children }) {
  return children;
}
