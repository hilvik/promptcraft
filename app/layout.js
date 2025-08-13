import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'PromptCraft - AI Prompt Enhancer',
  description: 'Transform your prompts into powerful AI instructions',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-black text-white antialiased`}>
        <div className="fixed inset-0 bg-black -z-10" />
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black -z-10" />
        {children}
        <Toaster 
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: 'rgb(24, 24, 27)',
              border: '1px solid rgb(39, 39, 42)',
              color: 'rgb(244, 244, 245)',
            },
          }}
        />
      </body>
    </html>
  )
}