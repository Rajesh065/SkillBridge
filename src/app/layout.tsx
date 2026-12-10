import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "SkillBridge | Professional Network & Career Platform",
  description: "Connect with professionals, discover opportunities, and grow your career",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        <noscript>
          <p style={{ padding: 24, fontFamily: "system-ui" }}>
            SkillBridge needs JavaScript enabled in your browser.
          </p>
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.__sbBoot=setTimeout(function(){
  if(window.__sbReady) return;
  var d=document.createElement('div');
  d.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#fef2f2;color:#991b1b;padding:14px 18px;font:14px system-ui;border-top:2px solid #dc2626';
  d.innerHTML='<b>SkillBridge scripts did not start.</b> Open the browser console (F12) and the terminal running <code>npm run dev</code> and look for red errors. Try a private window, disable ad/tracking blockers for localhost, or run <code>npm run build</code> then <code>npm start</code>.';
  document.body.appendChild(d);
},8000);`,
          }}
        />
        <AuthProvider>
          <AppShell>{children}</AppShell>
        </AuthProvider>
      </body>
    </html>
  );
}
