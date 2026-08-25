import { PageHeader } from "@/components/layout/PageHeader";
import { MortgageForm } from "@/components/calculator/MortgageForm";

export const metadata = {
  title: "Calculateur de Rachat de Crédit Immobilier | Maroc",
  description: "Simulez le rachat de votre crédit immobilier au Maroc pour voir si vous pouvez faire des économies en baissant votre taux ou vos mensualités.",
};

export default function RachatCalculateurPage() {
  return (
    <>
      <PageHeader 
        title="Simulateur : Rachat de Crédit" 
        description="Entrez le capital restant dû de votre ancien crédit comme 'Prix du bien' avec un apport de 0, et appliquez les taux actuels du marché."
      />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <MortgageForm />
      </div>
    </>
  );
}
