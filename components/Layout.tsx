import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Layout({children}:{children:React.ReactNode}){
  return (
    <div className="min-h-screen">
      <header className="header-grad sticky top-0 z-40">
        <div className="container flex items-center justify-between py-4">
          <Link href="/" className="text-xl font-extrabold">دیدگر</Link>
          <nav className="flex items-center gap-4">
            <Link href="/book" className="small-muted">رزرو</Link>
            <Link href="/dashboard" className="small-muted">داشبورد</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="container py-10">{children}</main>
      <footer className="py-8 text-center small-muted">© {new Date().getFullYear()} دیدگر — امنیت، سرعت، ضمانت</footer>
    </div>
  )
}
