import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

const title = "RESTART+ by Dekids | Reinvención para la era de la IA";
const description = "Una experiencia de reinvención personal, intelectual y profesional que integra inteligencia artificial, tecnología y emprendimiento.";
const image = "/assets/restart-compartir-2026.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://restartplus.mx"),
  title,
  description,
  icons: { icon: "/assets/favicon-restart-a-plus.png" },
  openGraph: { title, description, type: "website", locale: "es_MX", url: "/", images: [{ url: image, width: 1734, height: 907, alt: "RESTART+ by Dekids: Tu experiencia no caduca. Tus posibilidades tampoco." }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
export const viewport: Viewport = { themeColor: "#090909" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-MX"><body>{children}</body></html>;
}
