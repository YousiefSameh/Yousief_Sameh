import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/ui/Header";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const poppinsSans = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yousiefsameh.vercel.app"),
  title: {
    default: "يوسف سامح | مطور ويب متكامل",
    template: "%s | يوسف سامح",
  },
  description:
    "مطور ويب متكامل متخصص في Next.js و React و TypeScript والتقنيات الحديثة. مقيم في مصر مع خبرة في تطوير تطبيقات الويب المتكاملة والحلول البرمجية المبتكرة.",
  keywords: [
    "يوسف سامح",
    "Yousief Sameh",
    "مطور ويب متكامل",
    "مبرمج مصري",
    "مطور ويب",
    "مهندس برمجيات",
    "Next.js مطور",
    "React مطور",
    "TypeScript",
    "معرض أعمال",
    "مطور واجهات أمامية",
    "مطور خلفية",
    "تطوير مواقع",
    "مصر",
    "القاهرة",
    "Egyptian Developer",
    "Web Developer Egypt",
  ],
  authors: [{ name: "يوسف سامح" }],
  creator: "يوسف سامح",
  publisher: "يوسف سامح",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en-US",
    url: "https://yousiefsameh.vercel.app",
    siteName: "معرض أعمال يوسف سامح",
    title: "يوسف سامح | مطور ويب متكامل من مصر",
    description:
      "مطور ويب متكامل متخصص في Next.js و React و TypeScript. تصفح مشاريعي، مدونتي، وخبراتي المهنية في مجال تطوير الويب.",
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
  alternates: {
    canonical: "https://yousiefsameh.vercel.app",
  },
  other: {
    "google-site-verification": "your-google-verification-code",
    "baidu-site-verification": "your-baidu-verification-code",
    "norton-safeweb-site-verification": "your-norton-verification-code",
    country: "Egypt",
    city: "Cairo",
    countryCode: "EG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppinsSans.className} min-h-screen bg-[#222] antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
