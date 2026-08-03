import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "K8s Microservices Demo",
  description: "Frontend calling microservice-one → microservice-two",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
