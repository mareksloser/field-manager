import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {ReactNode} from "react";
import {NextIntlClientProvider} from "next-intl";

const geistSans = Geist({variable: "--font-geist-sans", subsets: ["latin"],});
const geistMono = Geist_Mono({variable: "--font-geist-mono", subsets: ["latin"],});

const clubName      = process.env.APP__CLUB_NAME || "Název klubu";
const title         = process.env.APP__TITLE || "Rezervace hriště";
const description   = process.env.APP__DESCRIPTION || "Uživatelé si mohou snadno zvolit volný termín, vytvořit rezervaci a spravovat své časy bez nutnosti osobního kontaktu.";

export const metadata: Metadata = {
  title: title + " | " + clubName,
  description:  description,
};

interface AdminLayoutProps {
    children: ReactNode;
    params: Promise<{ locale: string; slug: string }>;
}

export default async function RootLayout({ children, params }: AdminLayoutProps) {
    const { locale } = await params;

    return (
        <html lang={locale}>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <NextIntlClientProvider>{children}</NextIntlClientProvider>
            </body>
        </html>
    );
}
