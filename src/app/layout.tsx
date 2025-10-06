import './globals.css'
import type { ReactNode } from 'react'

export const metadata = {
  title: "AI Try-On",
  description: "Virtual Try-On App with AI and 3D Clothes"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <header className="bg-gray-950 px-6 py-4 shadow-md">
          <h1 className="text-2xl font-bold tracking-tight text-green-400">AI Try-On</h1>
        </header>
        <main className="min-h-screen bg-gray-900">{children}</main>
      </body>
    </html>
  );
}