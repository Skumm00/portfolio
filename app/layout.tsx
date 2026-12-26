import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { SnowBg } from '@/components/ui/snow-bg'

const inter = Inter({ subsets: ['latin'], weight: ['200','300'] })

export const metadata: Metadata = {
  title: "Skand Bajpai",
  description: 'Builder and student based in the Bay Area',
  icons: { icon: '/favicon.png' },
  openGraph: {
    title: "Skand Bajpai",
    description: 'Builder and student based in the Bay Area',
  },
  twitter: {
    card: 'summary',
    title: "Skand Bajpai",
    description: 'Builder and student based in the Bay Area',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme');
                if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <SnowBg />
          <div className="relative z-10 pointer-events-auto">
            {children}
          </div>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
