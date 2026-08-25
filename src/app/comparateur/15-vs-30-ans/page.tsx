import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { MortgageForm } from "@/components/calculator/MortgageForm";

export const metadata = {
  title: "Comparateur Crédit 15 ans vs 25 ans | Calculateur Crédit Immo",
  description: "Faut-il emprunter sur 15, 20 ou 25 ans au Maroc ? Comparez l'impact de la durée sur vos mensualités et sur le coût total du crédit.",
};

export default function CompareDurationPage() {
  return (
    <>
      <PageHeader 
        title="Comparateur de durées : 15 ans vs 25 ans" 
        description="Emprunter sur une longue durée baisse votre mensualité, mais fait exploser le coût total. Découvrez pourquoi."
      />
      <ArticleLayout>
        <h2>L'impact de la durée sur votre crédit immobilier</h2>
        <p>
          Au Maroc, la majorité des acquéreurs se dirigent spontanément vers des durées très longues (20, 25 voire 30 ans pour certains profils jeunes). Le but est souvent de minimiser la mensualité pour respecter le taux d'endettement ou pour conserver un niveau de vie confortable.
        </p>
        <p>
          <strong>Cependant, la durée a un double effet pervers sur le coût de votre crédit :</strong>
        </p>
        <ol>
          <li>Plus la durée est longue, plus vous payez d'intérêts (car l'argent vous est prêté plus longtemps).</li>
          <li>Plus la durée est longue, plus le <strong>taux appliqué par la banque est élevé</strong> (le risque de non-remboursement étant statistiquement plus grand).</li>
        </ol>

        <h2>Exemple concret au Maroc</h2>
        <p>Imaginons un prêt de 1 000 000 MAD :</p>
        <ul>
          <li><strong>Sur 15 ans (Taux ~4.2%) :</strong> Mensualité de ~7 400 MAD. Coût total (hors assurance) : ~350 000 MAD.</li>
          <li><strong>Sur 25 ans (Taux ~4.7%) :</strong> Mensualité de ~5 600 MAD. Coût total (hors assurance) : ~700 000 MAD.</li>
        </ul>
        <p>
          En allongeant la durée de 10 ans, vous gagnez 1 800 MAD de pouvoir d'achat par mois, mais <strong>votre crédit vous coûte le double</strong> !
        </p>

        <h2>Notre conseil</h2>
        <p>
          Le compromis idéal pour un premier achat au Maroc est généralement <strong>20 ans</strong>. Si vous avez la capacité d'emprunter sur 15 ans sans vous étouffer financièrement, faites-le. L'économie réalisée sur les intérêts est gigantesque.
        </p>
      </ArticleLayout>

      <div className="container mx-auto px-4 max-w-6xl mb-12">
        <div className="bg-muted p-4 rounded-lg mb-8 text-center text-muted-foreground">
          Utilisez le simulateur ci-dessous en modifiant le champ <strong>"Durée (Années)"</strong> pour voir l'impact immédiat sur le coût total.
        </div>
        <MortgageForm />
      </div>
    </>
  );
}
