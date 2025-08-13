import Header from '@/components/layout/Header'

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}