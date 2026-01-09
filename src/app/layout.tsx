import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from './providers'
import Footer from '@/components/Footer' // Import footer

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Bug & Feature Wishlist',
  description: 'Internal tracking system for issues and feature requests',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased flex flex-col min-h-screen`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <main className="flex-1">
            {children}
          </main>
          <Footer /> {/* Tambahkan footer di sini */}
        </ThemeProvider>
      </body>
    </html>
  )
}