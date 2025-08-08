import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  preload: true,
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Елена Миронова - Профессиональный риелтор в Крыму',
  description: 'Помогу найти дом вашей мечты или выгодно продать недвижимость. Индивидуальный подход и профессиональное сопровождение на всех этапах сделки.',
  keywords: 'риелтор, недвижимость, Крым, Севастополь, квартиры, дома, продажа, покупка',
  authors: [{ name: 'Елена Миронова' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Елена Миронова - Профессиональный риелтор в Крыму',
    description: 'Помогу найти дом вашей мечты или выгодно продать недвижимость',
    type: 'website',
    locale: 'ru_RU',
  },
    generator: 'v0.dev'
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#059669',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        
        {/* Предзагрузка критических ресурсов */}
        <link rel="preload" href="/images/elena-photo-1.png" as="image" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch для внешних ресурсов */}
        <link rel="dns-prefetch" href="//t.me" />
        <link rel="dns-prefetch" href="//agencies.domclick.ru" />
        
        {/* Критические стили inline */}
        <style dangerouslySetInnerHTML={{
          __html: `
            .hero-section{min-height:100vh;background:linear-gradient(135deg,#ecfdf5 0%,#ffffff 50%,#eff6ff 100%)}
            .loading-skeleton{background:linear-gradient(90deg,#f0f0f0 25%,#e0e0e0 50%,#f0f0f0 75%);background-size:200% 100%;animation:loading 1.5s infinite}
            @keyframes loading{0%{background-position:200% 0}100%{background-position:-200% 0}}
          `
        }} />
      </head>
      <body className={`${inter.className} font-sans`}>
        {children}
      </body>
    </html>
  )
}
