import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'PromptCraft - AI Prompt Enhancer',
  description: 'Transform your prompts into powerful AI instructions',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className} style={{ backgroundColor: '#000', color: '#fff' }}>
        <div style={{ minHeight: '100vh', background: '#000' }}>
          {children}
        </div>
      </body>
    </html>
  )
}