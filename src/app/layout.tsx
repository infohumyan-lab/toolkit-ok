import type { Metadata } from "next";
import "./globals.css";
import "./pdf-merge.css";
import "./content.css";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
export const metadata:Metadata={metadataBase:new URL("https://ustoolkit.com"),title:{default:"USToolkit – Free Online Tools",template:"%s | USToolkit"},description:"Free online PDF, image, writing, developer, SEO and productivity tools. Fast, simple and browser-friendly.",applicationName:"USToolkit",robots:{index:true,follow:true},openGraph:{title:"USToolkit – Free Online Tools",description:"Useful online tools for your everyday digital workflow.",url:"https://ustoolkit.com",siteName:"USToolkit",type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><div className="site-bg"/><SiteHeader/>{children}<SiteFooter/></body></html>}
