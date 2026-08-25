import Link from 'next/link'

export function Footer() {
  return (
    <footer className="w-full border-t bg-muted/40 py-8">
      <div className="container px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-bold mb-4">Calculateur Crédit Immo</h4>
          <p className="text-sm text-muted-foreground">
            L'outil de référence pour vos simulations de prêt immobilier au Maroc.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Simulateurs</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/calculateur" className="hover:text-primary">Calcul de Mensualité</Link></li>
            <li><Link href="/calculateur/capacite-emprunt" className="hover:text-primary">Capacité d'Emprunt</Link></li>
            <li><Link href="/rachat-credit/calculateur" className="hover:text-primary">Rachat de Crédit</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Taux & Aides</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/taux" className="hover:text-primary">Taux Bancaires</Link></li>
            <li><Link href="/programmes/damane-assakane" className="hover:text-primary">Damane Assakane</Link></li>
            <li><Link href="/programmes/fogarim-fogaloge" className="hover:text-primary">Fogarim & Fogaloge</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Légal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/mentions-legales" className="hover:text-primary">Mentions Légales</Link></li>
            <li><Link href="/confidentialite" className="hover:text-primary">Confidentialité</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Calculateur Crédit Immo. Tous droits réservés. Simulation non contractuelle.
      </div>
    </footer>
  )
}
