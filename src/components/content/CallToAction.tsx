import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Calculator } from 'lucide-react'

interface CallToActionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  href?: string;
}

export function CallToAction({ 
  title = "Prêt à estimer vos mensualités ?",
  description = "Utilisez notre simulateur gratuit pour obtenir un tableau d'amortissement détaillé pour votre projet immobilier au Maroc.",
  buttonText = "Lancer une simulation",
  href = "/calculateur"
}: CallToActionProps) {
  return (
    <div className="bg-primary/10 rounded-2xl p-8 text-center my-12 border border-primary/20">
      <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">{description}</p>
      <Button asChild size="lg" className="gap-2">
        <Link href={href}>
          <Calculator className="w-5 h-5" />
          {buttonText}
        </Link>
      </Button>
    </div>
  )
}
