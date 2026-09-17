import type { Metadata } from "next";
import "./globals.css";
import { profile } from "./profile";
import { SmoothWheelScroll } from "./smooth-wheel-scroll";

const title = profile.isDraft
  ? "Academic Homepage | Peking University Ph.D. Student"
  : `${profile.nameEn} | Academic Homepage`;

export const metadata: Metadata = {
  title,
  description:
    "Academic homepage of a Ph.D. student in Intelligent Science and Technology at the Wangxuan Institute of Computer Technology, Peking University.",
  verification: {
    google: "E_ErGdCskjL89BuK_Osv7S0jXsucj9i7238v-z9_S9k",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothWheelScroll />
        {children}
      </body>
    </html>
  );
}
