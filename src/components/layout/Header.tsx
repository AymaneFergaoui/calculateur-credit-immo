import Link from 'next/link'
import { Calculator, Percent, Home, Menu } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <Calculator className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg hidden sm:inline-block">
            Calculateur Crédit Immo
          </span>
        </Link>
        
        {/* Desktop Navigation (Mega Menu simplified for MVP) */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/calculateur" className="transition-colors hover:text-primary flex items-center gap-1">
            <Calculator className="h-4 w-4" />
            Simulateur Principal
          </Link>
          <Link href="/taux" className="transition-colors hover:text-primary flex items-center gap-1">
            <Percent className="h-4 w-4" />
            Taux & Programmes
          </Link>
          <Link href="/rachat-credit/calculateur" className="transition-colors hover:text-primary flex items-center gap-1">
            <Home className="h-4 w-4" />
            Rachat de Crédit
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-foreground">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </header>
  )
}
