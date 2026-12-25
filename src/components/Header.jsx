import { ShieldCheck } from 'lucide-react'
export default function Header() {
  return (
    <header className="bg-navy text-white border-b border-white/15">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <a href="/" className="flex items-center gap-2 font-serif text-xl"><ShieldCheck aria-hidden />FileSure</a>
        <nav aria-label="Main"><a href="#search" className="text-sm">Company search</a></nav>
      </div>
    </header>
  )
}
