import type { Metadata } from "next";
import "@/styles/globals.css";
import Preloader from "@/components/Preloader";
export const metadata: Metadata = {
 title: "Rajashi Developers Private Limited | Real Estate & Infrastructure",
 description: "Kolkata-based Rajashi Developers Private Limited, established in 2012, works across residential development, industrial parks and infrastructure, construction services and construction materials supply.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body><Preloader />{children}</body></html>;
}
