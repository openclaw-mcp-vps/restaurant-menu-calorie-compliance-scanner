import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menu Calorie Compliance Scanner",
  description: "Ensure your restaurant menu calorie labeling meets local regulations. Scan menus for compliance with NYC, CA, and EU standards."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ab7badad-aba2-4481-a192-668479999887"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
