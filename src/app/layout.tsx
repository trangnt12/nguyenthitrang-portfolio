import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import Shell from "@/components/Shell";
import "./globals.css";

const font = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const title = "Nguyen Thi Trang | Business Analyst Portfolio";
const description = "Business Analyst portfolio showcasing experience in Retail, F&B, Banking, and Telecom.";

export const metadata: Metadata = {
  // Đặt NEXT_PUBLIC_SITE_URL thành tên miền thật khi deploy
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: title, template: "%s | Nguyen Thi Trang" },
  description,
  openGraph: { title, description, type: "website", locale: "vi_VN", alternateLocale: "en_US" },
};

export const viewport: Viewport = { themeColor: "#14352a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: Next tắt smooth scroll khi chuyển trang
    <html lang="vi" className={font.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <LanguageProvider>
          <Shell>{children}</Shell>
        </LanguageProvider>
      </body>
    </html>
  );
}
