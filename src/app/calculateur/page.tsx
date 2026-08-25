import { MortgageForm } from "@/components/calculator/MortgageForm";

export default function CalculatorPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          Simulateur de Crédit Immobilier
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Calculez vos mensualités, analysez votre tableau d'amortissement et estimez le coût total de votre projet immobilier au Maroc.
        </p>
      </div>
      
      <MortgageForm />
    </div>
  );
}
