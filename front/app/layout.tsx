import { AuthProvider } from "../context/AuthContext";
import { Toaster } from "../components/ui/sonner";
import { getProfile } from "../lib/supabase/rol";
import { Montserrat } from "./fonts/fonts";
import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://blog.aprokhorenko.dev"),
  title: {
    default: "La casa del Junior",
    template: "%s | La casa del Junior",
  },
  description: "Blog de Aleksander Trujillo Prokhorenko, desarrollador junior. Avances, errores y aprendizajes en el camino del desarrollo web y multiplataforma.",
  keywords: ["desarrollo web", "junior developer", "programación", "blog", "Next.js"],
  authors: [{ name: "Aleksander Trujillo Prokhorenko" }],
  openGraph: {
    title: "La casa del Junior",
    description: "Blog de un desarrollador junior contando sus avances, errores y aprendizajes.",
    url: "https://blog.aprokhorenko.dev",
    siteName: "La casa del Junior",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "La casa del Junior",
    description: "Blog de un desarrollador junior contando sus avances, errores y aprendizajes.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${Montserrat.variable}`}>
      <body className="relative z-1">
        <Suspense fallback={null}>
          <AuthBootstrap>
            {children}
          </AuthBootstrap>
        </Suspense>
        <Toaster />
      </body>
    </html>
  )
}

const AuthBootstrap = async ({ children }: { children: React.ReactNode }) => {
  const profile = await getProfile()
  return (
    <AuthProvider initialData={profile}>
      {children}
    </AuthProvider>
  )
}