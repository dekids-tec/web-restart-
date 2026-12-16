import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = { title: "RESTART+ by Dekids", description: "RESTART+ by Dekids. Una experiencia de reinvención personal, intelectual y profesional para la era de la IA. Inicia el 23 de enero de 2027.", icons: { icon: "/assets/favicon-restart-a-plus.png" } };
export const viewport: Viewport = { themeColor: "#090909" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-MX"><body>{children}</body></html>;
}
