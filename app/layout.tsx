import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrightSmile Dental Clinic | Gentle Dentistry, Same-Week Appointments",
  description:
    "Family and cosmetic dentistry with same-week appointments, transparent prices and evening hours. Book your check-up today.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
